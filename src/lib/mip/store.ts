import { mkdir, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';
import { getStorage, ref, uploadBytes } from 'firebase/storage';
import { hasFirebaseEnv } from '@/lib/env';
import { MIP_CONTACT, SITE_ORIGIN } from './constants';
import type { MipAttachment } from './types';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

export function createReference(prefix = 'MIP') {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${y}${m}${day}-${rand}`;
}

function getServerApp() {
  if (!hasFirebaseEnv()) return null;
  try {
    return getApps().length ? getApp() : initializeApp(firebaseConfig);
  } catch (error) {
    console.error('MIP Firebase init failed:', error);
    return null;
  }
}

export type StoredMipRecord = {
  type: 'oportunidad' | 'perfil';
  reference: string;
  payload: Record<string, unknown>;
};

function mipDataDir() {
  if (process.env.K_SERVICE || process.env.FUNCTION_TARGET) {
    return path.join(os.tmpdir(), 'mip');
  }
  return path.join(process.cwd(), 'data', 'mip');
}

export async function uploadMipAttachments(
  type: 'oportunidad' | 'perfil',
  reference: string,
  files: File[],
): Promise<MipAttachment[]> {
  if (files.length === 0) return [];
  const app = getServerApp();
  const storage = app ? getStorage(app) : null;
  const uploaded: MipAttachment[] = [];

  for (const file of files) {
    const safeName = (file.name.replace(/[^\w.\-]+/g, '_').slice(0, 80) || 'archivo').replace(/^\.+/, '');
    const storagePath = `mip/${type}/${reference}/${Date.now()}-${safeName}`;
    const meta: MipAttachment = {
      name: file.name.slice(0, 180),
      type: file.type,
      size: file.size,
    };

    if (storage) {
      try {
        const buffer = Buffer.from(await file.arrayBuffer());
        await uploadBytes(ref(storage, storagePath), buffer, {
          contentType: file.type || 'application/octet-stream',
        });
        meta.path = storagePath;
      } catch (error) {
        console.error('MIP Storage upload failed:', error);
      }
    }

    uploaded.push(meta);
  }

  return uploaded;
}

export async function persistMipRecord(record: StoredMipRecord) {
  const destinations: string[] = [];
  const errors: string[] = [];
  let id: string | undefined;

  const app = getServerApp();
  if (app) {
    try {
      const db = getFirestore(app);
      const col = record.type === 'oportunidad' ? 'mipOportunidades' : 'mipPerfiles';
      const docRef = await addDoc(collection(db, col), {
        ...record.payload,
        type: record.type,
        reference: record.reference,
        status: 'nueva',
        notas: [],
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      id = docRef.id;
      destinations.push('firestore');
    } catch (error) {
      console.error('MIP Firestore write failed:', error);
      errors.push('firestore');
    }
  }

  try {
    const dir = mipDataDir();
    await mkdir(dir, { recursive: true });
    const file = path.join(dir, `${record.reference}.json`);
    await writeFile(
      file,
      JSON.stringify(
        {
          ...record,
          id,
          storedAt: new Date().toISOString(),
        },
        null,
        2,
      ),
      'utf8',
    );
    destinations.push('local');
  } catch (error) {
    console.error('MIP local write failed:', error);
    errors.push('local');
  }

  return { ok: destinations.length > 0, destinations, errors, id };
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function sendResendEmail(input: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return false;
  const from =
    process.env.MIP_NOTIFY_FROM || `MEPROCENT Industrial Partners <${MIP_CONTACT.email}>`;
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${key}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject: input.subject,
        html: input.html,
        reply_to: input.replyTo,
      }),
    });
    if (!res.ok) {
      const body = await res.text().catch(() => '');
      console.error('MIP Resend failed:', res.status, body);
      return false;
    }
    return true;
  } catch (error) {
    console.error('MIP Resend error:', error);
    return false;
  }
}

export async function notifyMipRecord(record: StoredMipRecord & { id?: string }) {
  const webhook = process.env.MIP_NOTIFY_WEBHOOK;
  const internList = (process.env.MIP_NOTIFY_EMAIL || MIP_CONTACT.email)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
  const origin = process.env.NEXT_PUBLIC_SITE_URL || SITE_ORIGIN;
  const channels: string[] = [];
  let confirmationEmail = false;
  const isOpp = record.type === 'oportunidad';
  const portalPath = isOpp
    ? record.id
      ? `/mip/oportunidades/${record.id}`
      : '/mip'
    : record.id
      ? `/mip/perfiles/${record.id}`
      : '/mip';
  const nombre = String(record.payload.nombre || '');
  const email = String(record.payload.email || '');
  const telefono = String(record.payload.telefono || '');
  const especialidad = String(record.payload.especialidad || '');
  const localidad = String(record.payload.localidad || '');
  const descripcion = String(record.payload.descripcion || record.payload.presentacion || '');

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: isOpp ? 'mip_project_submitted' : 'mip_profile_submitted',
          reference: record.reference,
          type: record.type,
          especialidad,
          localidad,
          url: `${origin}${portalPath}`,
        }),
      });
      if (res.ok) channels.push('webhook');
    } catch (error) {
      console.error('MIP webhook failed:', error);
    }
  }

  if (process.env.RESEND_API_KEY) {
    const kind = isOpp ? 'oportunidad comercial' : 'perfil profesional';
    const internHtml = `
        <p>Ingresó una ${kind} a Industrial Partners.</p>
        <p><strong>Referencia:</strong> ${escapeHtml(record.reference)}<br/>
        <strong>Nombre:</strong> ${escapeHtml(nombre)}<br/>
        <strong>Teléfono:</strong> ${escapeHtml(telefono)}<br/>
        <strong>Correo:</strong> ${escapeHtml(email)}<br/>
        <strong>Especialidad:</strong> ${escapeHtml(especialidad)}<br/>
        <strong>Localidad:</strong> ${escapeHtml(localidad)}</p>
        ${descripcion ? `<p><strong>Detalle:</strong><br/>${escapeHtml(descripcion).replace(/\n/g, '<br/>')}</p>` : ''}
        <p><a href="${origin}${portalPath}">Abrir en el portal</a></p>
      `;
    for (const intern of internList) {
      const internOk = await sendResendEmail({
        to: intern,
        subject: `MIP ${isOpp ? 'oportunidad' : 'perfil'} ${record.reference}`,
        replyTo: email || undefined,
        html: internHtml,
      });
      if (internOk) channels.push('email-interno');
    }

    if (email) {
      confirmationEmail = await sendResendEmail({
        to: email,
        subject: `Recibimos tu consulta (${record.reference})`,
        html: `
          <p>Hola${nombre ? ` ${escapeHtml(nombre.split(' ')[0])}` : ''},</p>
          <p>Recibimos tu ${kind} en MEPROCENT INDUSTRIAL PARTNERS.</p>
          <p>Número de referencia: <strong>${escapeHtml(record.reference)}</strong></p>
          <p>La presentación no implica aprobación, contratación ni financiamiento. Un responsable puede contactarte para evaluar el caso.</p>
          <p>Si querés escribirnos: ${MIP_CONTACT.phoneDisplay} · ${MIP_CONTACT.email}</p>
        `,
      });
      if (confirmationEmail) channels.push('email-confirmacion');
    }
  }

  return { channels, confirmationEmail };
}

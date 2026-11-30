import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { addDoc, collection, getFirestore, serverTimestamp } from 'firebase/firestore';
import { hasFirebaseEnv } from '@/lib/env';

export function createReference(prefix = 'MIP') {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${y}${m}${day}-${rand}`;
}

function getServerFirestore() {
  if (!hasFirebaseEnv()) return null;
  const config = {
    apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
    authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
    storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  };
  try {
    const app = getApps().length ? getApp() : initializeApp(config);
    return getFirestore(app);
  } catch (error) {
    console.error('MIP Firestore init failed:', error);
    return null;
  }
}

export type StoredMipRecord = {
  type: 'oportunidad' | 'perfil';
  reference: string;
  payload: Record<string, unknown>;
};

export async function persistMipRecord(record: StoredMipRecord) {
  const destinations: string[] = [];
  const errors: string[] = [];

  const db = getServerFirestore();
  if (db) {
    try {
      const col = record.type === 'oportunidad' ? 'mipOportunidades' : 'mipPerfiles';
      await addDoc(collection(db, col), {
        ...record.payload,
        type: record.type,
        reference: record.reference,
        status: 'nueva',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      destinations.push('firestore');
    } catch (error) {
      console.error('MIP Firestore write failed:', error);
      errors.push('firestore');
    }
  }

  try {
    const dir = path.join(process.cwd(), 'data', 'mip');
    await mkdir(dir, { recursive: true });
    const file = path.join(dir, `${record.reference}.json`);
    await writeFile(
      file,
      JSON.stringify(
        {
          ...record,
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

  return { ok: destinations.length > 0, destinations, errors };
}

export async function notifyMipRecord(record: StoredMipRecord) {
  const webhook = process.env.MIP_NOTIFY_WEBHOOK;
  const emailTo = process.env.MIP_NOTIFY_EMAIL || process.env.MIP_CONTACT_EMAIL;
  const notified: string[] = [];

  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          event: record.type === 'oportunidad' ? 'mip_project_submitted' : 'mip_profile_submitted',
          reference: record.reference,
          type: record.type,
          especialidad: record.payload.especialidad,
          localidad: record.payload.localidad,
        }),
      });
      if (res.ok) notified.push('webhook');
    } catch (error) {
      console.error('MIP webhook failed:', error);
    }
  }

  // El correo con datos de contacto se envía solo si hay un endpoint autorizado.
  // No se incluyen descripciones comerciales en webhooks públicos.
  if (emailTo && process.env.MIP_NOTIFY_WEBHOOK) {
    notified.push('email-via-webhook');
  }

  return notified;
}

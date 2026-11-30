import { NextResponse } from 'next/server';
import { FILE_LIMITS } from '@/lib/mip/constants';
import { derivePriority } from '@/lib/mip/priority';
import { clientKey, rateLimit } from '@/lib/mip/rate-limit';
import { isAllowedFile, opportunitySchema } from '@/lib/mip/schema';
import { createReference, notifyMipRecord, persistMipRecord, uploadMipAttachments } from '@/lib/mip/store';

export const runtime = 'nodejs';
export const maxDuration = 60;

const MIN_MS = 2500;

export async function POST(request: Request) {
  const limited = rateLimit(`opp:${clientKey(request)}`, 5, 60 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: 'Demasiadas solicitudes. Esperá un rato e intentá de nuevo.' },
      { status: 429 },
    );
  }

  let payloadRaw: unknown;
  const incomingFiles: File[] = [];

  const contentType = request.headers.get('content-type') || '';
  try {
    if (contentType.includes('multipart/form-data')) {
      const form = await request.formData();
      payloadRaw = JSON.parse(String(form.get('payload') || '{}'));
      const files = form.getAll('files');
      for (const item of files) {
        if (!(item instanceof File)) continue;
        if (!isAllowedFile(item)) {
          return NextResponse.json(
            { ok: false, error: `Archivo no permitido: ${item.name}. Solo JPG, PNG, WEBP o PDF de hasta 4 MB.` },
            { status: 400 },
          );
        }
        if (incomingFiles.length >= FILE_LIMITS.maxFiles) break;
        incomingFiles.push(item);
      }
    } else {
      payloadRaw = await request.json();
    }
  } catch {
    return NextResponse.json({ ok: false, error: 'No se pudo leer el formulario.' }, { status: 400 });
  }

  const parsed = opportunitySchema.safeParse(payloadRaw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Revisá los datos ingresados.' }, { status: 400 });
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true, reference: createReference('MIP') });
  }
  if (data.startedAt && Date.now() - data.startedAt < MIN_MS) {
    return NextResponse.json({ ok: false, error: 'El envío fue demasiado rápido. Intentá de nuevo.' }, { status: 400 });
  }

  const reference = createReference('MIP');
  const { website: _hp, startedAt: _t, ...safe } = data;
  const adjuntos = await uploadMipAttachments('oportunidad', reference, incomingFiles);
  const stored = await persistMipRecord({
    type: 'oportunidad',
    reference,
    payload: {
      ...safe,
      adjuntos,
      priority: derivePriority(data),
      userAgent: request.headers.get('user-agent')?.slice(0, 180) || '',
    },
  });

  if (!stored.ok) {
    return NextResponse.json(
      { ok: false, error: 'No pudimos registrar la oportunidad. Intentá de nuevo o escribinos por WhatsApp.' },
      { status: 503 },
    );
  }

  const notified = await notifyMipRecord({
    type: 'oportunidad',
    reference,
    id: stored.id,
    payload: {
      nombre: data.nombre,
      email: data.email,
      telefono: data.telefono,
      especialidad: data.especialidad,
      localidad: data.localidad,
      descripcion: data.descripcion,
    },
  });

  return NextResponse.json({ ok: true, reference, confirmationEmail: notified.confirmationEmail });
}

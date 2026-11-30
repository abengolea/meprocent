import { NextResponse } from 'next/server';
import { clientKey, rateLimit } from '@/lib/mip/rate-limit';
import { profileSchema } from '@/lib/mip/schema';
import { createReference, notifyMipRecord, persistMipRecord } from '@/lib/mip/store';

export const runtime = 'nodejs';
export const maxDuration = 60;

const MIN_MS = 2500;

export async function POST(request: Request) {
  const limited = rateLimit(`perfil:${clientKey(request)}`, 5, 60 * 60 * 1000);
  if (!limited.ok) {
    return NextResponse.json(
      { ok: false, error: 'Demasiadas solicitudes. Esperá un rato e intentá de nuevo.' },
      { status: 429 },
    );
  }

  let payloadRaw: unknown;
  try {
    payloadRaw = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'No se pudo leer el formulario.' }, { status: 400 });
  }

  const parsed = profileSchema.safeParse(payloadRaw);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: 'Revisá los datos ingresados.' }, { status: 400 });
  }

  const data = parsed.data;
  if (data.website) {
    return NextResponse.json({ ok: true, reference: createReference('RED') });
  }
  if (data.startedAt && Date.now() - data.startedAt < MIN_MS) {
    return NextResponse.json({ ok: false, error: 'El envío fue demasiado rápido. Intentá de nuevo.' }, { status: 400 });
  }

  const reference = createReference('RED');
  const { website: _hp, startedAt: _t, ...safe } = data;
  const stored = await persistMipRecord({
    type: 'perfil',
    reference,
    payload: {
      ...safe,
      userAgent: request.headers.get('user-agent')?.slice(0, 180) || '',
    },
  });

  if (!stored.ok) {
    return NextResponse.json(
      { ok: false, error: 'No pudimos registrar el perfil. Intentá de nuevo o escribinos por WhatsApp.' },
      { status: 503 },
    );
  }

  const notified = await notifyMipRecord({
    type: 'perfil',
    reference,
    id: stored.id,
    payload: {
      nombre: data.nombre,
      email: data.email,
      telefono: data.telefono,
      especialidad: data.especialidad,
      localidad: data.localidad,
      presentacion: data.presentacion || data.experiencia,
    },
  });

  return NextResponse.json({ ok: true, reference, confirmationEmail: notified.confirmationEmail });
}

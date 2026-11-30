'use client';

import * as React from 'react';
import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { MIP_CONTACT, MIP_PATHS } from '@/lib/mip/constants';
import { profileSchema } from '@/lib/mip/schema';
import { ESPECIALIDADES } from '@/lib/mip/types';
import { trackMipEvent } from '@/lib/mip/analytics';
import { FieldError } from './ui';

type FieldErrors = Record<string, string>;

export function ProfileForm() {
  const startedAt = React.useRef(Date.now());
  const trackedStart = React.useRef(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [reference, setReference] = React.useState<string | null>(null);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [confirmationEmail, setConfirmationEmail] = React.useState(false);

  if (reference) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h2 className="mt-4 font-headline text-2xl font-bold uppercase text-secondary">Recibimos tu perfil.</h2>
        <p className="mt-3 text-muted-foreground">
          Gracias por presentarte. El registro no implica contratación, incorporación automática ni garantía de
          oportunidades.
        </p>
        <p className="mt-4 font-medium">
          Referencia: <span className="font-mono text-primary">{reference}</span>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          {confirmationEmail
            ? 'Te enviamos un correo con este número de referencia.'
            : 'Guardá el número de referencia por si nos escribís.'}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href={MIP_PATHS.home}>Volver a Industrial Partners</Link>
          </Button>
          <Button asChild variant="outline">
            <a
              href={`https://wa.me/${MIP_CONTACT.whatsapp}?text=${encodeURIComponent(
                `Hola. Presenté mi perfil profesional (ref. ${reference}) y quería confirmar que lo recibieron.`,
              )}`}
              target="_blank"
              rel="noreferrer"
            >
              Escribir por WhatsApp
            </a>
          </Button>
        </div>
      </div>
    );
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const fd = new FormData(event.currentTarget);
    const payload = {
      nombre: String(fd.get('nombre') || ''),
      localidad: String(fd.get('localidad') || ''),
      telefono: String(fd.get('telefono') || ''),
      email: String(fd.get('email') || ''),
      especialidad: String(fd.get('especialidad') || ''),
      experiencia: String(fd.get('experiencia') || ''),
      servicios: String(fd.get('servicios') || ''),
      herramientas: String(fd.get('herramientas') || ''),
      capacidadOperativa: String(fd.get('capacidadOperativa') || ''),
      disponibilidad: String(fd.get('disponibilidad') || ''),
      web: String(fd.get('web') || ''),
      presentacion: String(fd.get('presentacion') || ''),
      privacyAccepted: fd.get('privacyAccepted') === 'on' ? true : false,
      marketingAccepted: fd.get('marketingAccepted') === 'on',
      website: String(fd.get('website') || ''),
      startedAt: startedAt.current,
      sourcePage: MIP_PATHS.red,
    };
    const parsed = profileSchema.safeParse(payload);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setFormError('Revisá los campos marcados.');
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      const res = await fetch('/api/mip/perfiles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok || !data?.reference) {
        setFormError(data?.error || 'No pudimos confirmar la recepción. Intentá de nuevo.');
        return;
      }
      setReference(data.reference);
      setConfirmationEmail(Boolean(data.confirmationEmail));
      trackMipEvent('mip_profile_submitted', { ok: true });
    } catch {
      setFormError('No pudimos confirmar la recepción. Intentá de nuevo.');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      className="space-y-5"
      noValidate
      onFocus={() => {
        if (!trackedStart.current) {
          trackedStart.current = true;
          trackMipEvent('mip_form_start', { form: 'perfil' });
        }
      }}
    >
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <Label htmlFor="nombre">Nombre y apellido</Label>
          <Input id="nombre" name="nombre" required className="mt-1.5" autoComplete="name" />
          <FieldError>{errors.nombre}</FieldError>
        </div>
        <div>
          <Label htmlFor="localidad">Localidad</Label>
          <Input id="localidad" name="localidad" required className="mt-1.5" />
          <FieldError>{errors.localidad}</FieldError>
        </div>
        <div>
          <Label htmlFor="telefono">Teléfono</Label>
          <Input id="telefono" name="telefono" type="tel" required className="mt-1.5" />
          <FieldError>{errors.telefono}</FieldError>
        </div>
        <div>
          <Label htmlFor="email">Correo electrónico</Label>
          <Input id="email" name="email" type="email" required className="mt-1.5" />
          <FieldError>{errors.email}</FieldError>
        </div>
        <div>
          <Label htmlFor="especialidad">Especialidad</Label>
          <select
            id="especialidad"
            name="especialidad"
            required
            defaultValue=""
            className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
          >
            <option value="" disabled>
              Seleccioná
            </option>
            {ESPECIALIDADES.map((e) => (
              <option key={e} value={e}>
                {e}
              </option>
            ))}
          </select>
          <FieldError>{errors.especialidad}</FieldError>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="experiencia">Experiencia</Label>
          <Textarea id="experiencia" name="experiencia" required rows={4} className="mt-1.5" />
          <FieldError>{errors.experiencia}</FieldError>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="servicios">Servicios que realiza</Label>
          <Textarea id="servicios" name="servicios" required rows={4} className="mt-1.5" />
          <FieldError>{errors.servicios}</FieldError>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="herramientas">Herramientas y maquinaria disponibles (opcional)</Label>
          <Textarea id="herramientas" name="herramientas" rows={3} className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="capacidadOperativa">Capacidad operativa (opcional)</Label>
          <Input id="capacidadOperativa" name="capacidadOperativa" className="mt-1.5" />
        </div>
        <div>
          <Label htmlFor="disponibilidad">Disponibilidad para proyectos (opcional)</Label>
          <Input id="disponibilidad" name="disponibilidad" className="mt-1.5" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="web">Página web o perfil comercial (opcional)</Label>
          <Input id="web" name="web" className="mt-1.5" />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="presentacion">Presentación profesional (opcional)</Label>
          <Textarea id="presentacion" name="presentacion" rows={4} className="mt-1.5" />
        </div>
      </div>

      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="privacyAccepted" required className="mt-1 h-4 w-4 accent-primary" />
        <span>
          Acepto la{' '}
          <Link href={MIP_PATHS.privacidad} className="text-primary underline-offset-2 hover:underline">
            política de privacidad
          </Link>
          . Obligatorio.
        </span>
      </label>
      <FieldError>{errors.privacyAccepted}</FieldError>
      <label className="flex items-start gap-2 text-sm text-muted-foreground">
        <input type="checkbox" name="marketingAccepted" className="mt-1 h-4 w-4 accent-primary" />
        <span>Acepto recibir comunicaciones comerciales. Opcional.</span>
      </label>

      {formError && (
        <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive" role="alert">
          {formError}
        </p>
      )}

      <Button type="submit" size="lg" className="font-semibold" disabled={submitting}>
        {submitting ? 'Enviando…' : 'Presentar mi perfil'}
      </Button>
    </form>
  );
}

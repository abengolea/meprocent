'use client';

import * as React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { FILE_LIMITS, MIP_CONTACT, MIP_PATHS } from '@/lib/mip/constants';
import { isAllowedFile, opportunitySchema } from '@/lib/mip/schema';
import { ESPECIALIDADES, NECESIDADES, SITUACIONES_COMERCIALES } from '@/lib/mip/types';
import { trackMipEvent } from '@/lib/mip/analytics';
import { FieldError } from './ui';

type FieldErrors = Record<string, string>;

export function OpportunityForm() {
  const search = useSearchParams();
  const startedAt = React.useRef(Date.now());
  const trackedStart = React.useRef(false);
  const [step, setStep] = React.useState<1 | 2>(1);
  const [submitting, setSubmitting] = React.useState(false);
  const [reference, setReference] = React.useState<string | null>(null);
  const [formError, setFormError] = React.useState<string | null>(null);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [files, setFiles] = React.useState<File[]>([]);
  const [fileNote, setFileNote] = React.useState<string | null>(null);
  const [confirmationEmail, setConfirmationEmail] = React.useState(false);

  const markStart = () => {
    if (!trackedStart.current) {
      trackedStart.current = true;
      trackMipEvent('mip_form_start', { form: 'oportunidad' });
    }
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError(null);
    const fd = new FormData(event.currentTarget);
    const necesidades = fd.getAll('necesidades').map(String);
    const payload = {
      nombre: String(fd.get('nombre') || ''),
      telefono: String(fd.get('telefono') || ''),
      email: String(fd.get('email') || ''),
      localidad: String(fd.get('localidad') || ''),
      especialidad: String(fd.get('especialidad') || ''),
      descripcion: String(fd.get('descripcion') || ''),
      situacion: String(fd.get('situacion') || ''),
      necesidades,
      valorEstimado: String(fd.get('valorEstimado') || ''),
      capitalEstimado: String(fd.get('capitalEstimado') || ''),
      plazoEjecucion: String(fd.get('plazoEjecucion') || ''),
      fechaInicio: String(fd.get('fechaInicio') || ''),
      condicionesPago: String(fd.get('condicionesPago') || ''),
      recursosPropios: String(fd.get('recursosPropios') || ''),
      sinInformacionEconomica: fd.get('sinInformacionEconomica') === 'on',
      privacyAccepted: fd.get('privacyAccepted') === 'on' ? true : false,
      marketingAccepted: fd.get('marketingAccepted') === 'on',
      website: String(fd.get('website') || ''),
      startedAt: startedAt.current,
      sourcePage: search.get('from') || MIP_PATHS.presentar,
      utmSource: search.get('utm_source') || '',
      utmMedium: search.get('utm_medium') || '',
      utmCampaign: search.get('utm_campaign') || '',
    };

    const parsed = opportunitySchema.safeParse(payload);
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] || 'form');
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      setStep(1);
      setFormError('Revisá los campos marcados. Los datos esenciales son obligatorios.');
      return;
    }
    setErrors({});

    const body = new FormData();
    body.append('payload', JSON.stringify(parsed.data));
    for (const file of files) body.append('files', file);

    setSubmitting(true);
    try {
      const res = await fetch('/api/mip/oportunidades', { method: 'POST', body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data?.ok || !data?.reference) {
        setFormError(data?.error || 'No pudimos confirmar la recepción. Intentá de nuevo o escribinos por WhatsApp.');
        return;
      }
      setReference(data.reference);
      setConfirmationEmail(Boolean(data.confirmationEmail));
      trackMipEvent('mip_project_submitted', { ok: true });
    } catch {
      setFormError('No pudimos confirmar la recepción. Intentá de nuevo o escribinos por WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  }

  function onFiles(list: FileList | null) {
    if (!list) return;
    const incoming = Array.from(list);
    const next: File[] = [];
    let note: string | null = null;
    for (const file of incoming) {
      if (!isAllowedFile(file)) {
        note = `No se aceptó ${file.name}. Solo JPG, PNG, WEBP o PDF de hasta 4 MB.`;
        continue;
      }
      next.push(file);
    }
    const merged = [...files, ...next].slice(0, FILE_LIMITS.maxFiles);
    if (files.length + next.length > FILE_LIMITS.maxFiles) {
      note = `Se pueden adjuntar hasta ${FILE_LIMITS.maxFiles} archivos.`;
    }
    setFiles(merged);
    setFileNote(note);
  }

  if (reference) {
    return (
      <div className="rounded-lg border border-border bg-card p-8 text-center shadow-sm">
        <CheckCircle2 className="mx-auto h-12 w-12 text-primary" aria-hidden />
        <h2 className="mt-4 font-headline text-2xl font-bold uppercase text-secondary">Recibimos tu oportunidad.</h2>
        <p className="mt-3 text-muted-foreground">
          Gracias por contactar a MEPROCENT INDUSTRIAL PARTNERS. Analizaremos la información presentada para evaluar las
          posibilidades de colaboración.
        </p>
        <p className="mt-4 font-medium text-foreground">
          Número de referencia: <span className="font-mono text-primary">{reference}</span>
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          La presentación de una oportunidad no implica aprobación, contratación ni financiamiento automático.
          {confirmationEmail
            ? ' Te enviamos un correo con este número de referencia.'
            : ' Guardá el número de referencia por si nos escribís.'}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <Link href={MIP_PATHS.home}>Volver a Industrial Partners</Link>
          </Button>
          <Button asChild variant="outline">
            <a
              href={`https://wa.me/${MIP_CONTACT.whatsapp}?text=${encodeURIComponent(
                `Hola. Presenté una oportunidad (ref. ${reference}) y quería confirmar que la recibieron.`,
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

  return (
    <form onSubmit={onSubmit} className="space-y-8" noValidate onFocus={markStart}>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />

      <fieldset className="space-y-5">
        <legend className="font-headline text-xl font-semibold uppercase text-secondary">Datos esenciales</legend>
        <p className="text-sm text-muted-foreground">Esta primera etapa se puede completar desde el celular.</p>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <Label htmlFor="nombre">Nombre y apellido</Label>
            <Input id="nombre" name="nombre" autoComplete="name" required className="mt-1.5" />
            <FieldError>{errors.nombre}</FieldError>
          </div>
          <div>
            <Label htmlFor="telefono">Teléfono o WhatsApp</Label>
            <Input id="telefono" name="telefono" type="tel" autoComplete="tel" required className="mt-1.5" />
            <FieldError>{errors.telefono}</FieldError>
          </div>
          <div>
            <Label htmlFor="email">Correo electrónico</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required className="mt-1.5" />
            <FieldError>{errors.email}</FieldError>
          </div>
          <div>
            <Label htmlFor="localidad">Localidad</Label>
            <Input id="localidad" name="localidad" autoComplete="address-level2" required className="mt-1.5" />
            <FieldError>{errors.localidad}</FieldError>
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
            <Label htmlFor="descripcion">Descripción breve de la oportunidad</Label>
            <Textarea
              id="descripcion"
              name="descripcion"
              required
              rows={5}
              className="mt-1.5"
              placeholder="Qué trabajo apareció, qué te falta para llevarlo adelante. No hace falta nombrar al cliente."
            />
            <FieldError>{errors.descripcion}</FieldError>
          </div>
        </div>
      </fieldset>

      {step === 1 && (
        <Button type="button" variant="outline" onClick={() => setStep(2)}>
          Agregar más detalles (opcional)
        </Button>
      )}

      {step === 2 && (
        <fieldset className="space-y-6 border-t border-border pt-8">
          <legend className="font-headline text-xl font-semibold uppercase text-secondary">
            Información del proyecto (opcional)
          </legend>

          <div>
            <Label htmlFor="situacion">Situación comercial</Label>
            <select
              id="situacion"
              name="situacion"
              defaultValue=""
              className="mt-1.5 flex h-10 w-full rounded-md border border-input bg-background px-3 text-sm"
            >
              <option value="">Prefiero no indicarlo todavía</option>
              {SITUACIONES_COMERCIALES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          <fieldset>
            <legend className="text-sm font-medium">Qué necesito</legend>
            <p className="text-xs text-muted-foreground">Podés marcar más de una opción.</p>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {NECESIDADES.map((n) => (
                <label key={n.value} className="flex items-start gap-2 text-sm">
                  <input type="checkbox" name="necesidades" value={n.value} className="mt-1 h-4 w-4 accent-primary" />
                  <span>{n.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="valorEstimado">Valor estimado del proyecto</Label>
              <Input id="valorEstimado" name="valorEstimado" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="capitalEstimado">Capital estimado necesario</Label>
              <Input id="capitalEstimado" name="capitalEstimado" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="plazoEjecucion">Plazo de ejecución</Label>
              <Input id="plazoEjecucion" name="plazoEjecucion" className="mt-1.5" />
            </div>
            <div>
              <Label htmlFor="fechaInicio">Fecha prevista de inicio</Label>
              <Input id="fechaInicio" name="fechaInicio" type="date" className="mt-1.5" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="condicionesPago">Condiciones de pago del cliente</Label>
              <Input id="condicionesPago" name="condicionesPago" className="mt-1.5" />
            </div>
            <div className="sm:col-span-2">
              <Label htmlFor="recursosPropios">Recursos propios disponibles</Label>
              <Textarea id="recursosPropios" name="recursosPropios" rows={3} className="mt-1.5" />
            </div>
          </div>
          <label className="flex items-start gap-2 text-sm">
            <input type="checkbox" name="sinInformacionEconomica" className="mt-1 h-4 w-4 accent-primary" />
            <span>No tengo esa información económica todavía.</span>
          </label>
        </fieldset>
      )}

      <div>
        <Label htmlFor="files">Documentación opcional</Label>
        <p className="mt-1 text-xs text-muted-foreground">
          Fotografías, planos, presupuestos o especificaciones en JPG, PNG, WEBP o PDF. Máximo {FILE_LIMITS.maxFiles}{' '}
          archivos de 4 MB. No compartas documentos confidenciales de terceros sin autorización. No envíes DNI, CUIT ni
          datos bancarios en esta instancia.
        </p>
        <Input
          id="files"
          type="file"
          className="mt-2"
          accept={FILE_LIMITS.acceptAttr}
          multiple
          onChange={(e) => onFiles(e.target.files)}
        />
        {fileNote && <p className="mt-1 text-sm text-destructive">{fileNote}</p>}
        {files.length > 0 && (
          <ul className="mt-2 list-disc pl-5 text-sm text-muted-foreground">
            {files.map((f) => (
              <li key={f.name}>
                {f.name} ({Math.round(f.size / 1024)} KB)
              </li>
            ))}
          </ul>
        )}
      </div>

      <fieldset className="space-y-3 border-t border-border pt-6">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="privacyAccepted" required className="mt-1 h-4 w-4 accent-primary" />
          <span>
            Acepto la{' '}
            <Link href={MIP_PATHS.privacidad} className="text-primary underline-offset-2 hover:underline">
              política de privacidad
            </Link>{' '}
            y las{' '}
            <Link href={MIP_PATHS.condiciones} className="text-primary underline-offset-2 hover:underline">
              condiciones de presentación
            </Link>
            . Obligatorio para enviar.
          </span>
        </label>
        <FieldError>{errors.privacyAccepted}</FieldError>
        <label className="flex items-start gap-2 text-sm text-muted-foreground">
          <input type="checkbox" name="marketingAccepted" className="mt-1 h-4 w-4 accent-primary" />
          <span>Acepto recibir comunicaciones comerciales de MEPROCENT. Opcional: no es necesario para enviar.</span>
        </label>
      </fieldset>

      {formError && (
        <p className="rounded-md border border-destructive/30 bg-destructive/5 px-3 py-2 text-sm text-destructive" role="alert">
          {formError}
        </p>
      )}

      <Button type="submit" size="lg" className="w-full font-semibold sm:w-auto" disabled={submitting}>
        {submitting ? 'Enviando…' : 'Solicitar evaluación de mi proyecto'}
      </Button>
    </form>
  );
}

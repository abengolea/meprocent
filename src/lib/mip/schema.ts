import { z } from 'zod';
import { FILE_LIMITS } from './constants';
import { ESPECIALIDADES, NECESIDADES, SITUACIONES_COMERCIALES } from './types';

const especialidadValues = ESPECIALIDADES as unknown as [string, ...string[]];
const situacionValues = SITUACIONES_COMERCIALES.map((s) => s.value) as [string, ...string[]];
const necesidadValues = NECESIDADES.map((n) => n.value) as [string, ...string[]];

const phoneLike = z
  .string()
  .trim()
  .min(8, 'Ingresá un teléfono o WhatsApp válido.')
  .max(40)
  .regex(/^[0-9+\s()-]+$/, 'Usá solo números y símbolos telefónicos.');

export const opportunitySchema = z.object({
  nombre: z.string().trim().min(3, 'Ingresá tu nombre y apellido.').max(120),
  telefono: phoneLike,
  email: z.string().trim().email('Ingresá un correo electrónico válido.').max(160),
  localidad: z.string().trim().min(2, 'Ingresá tu localidad.').max(120),
  especialidad: z.enum(especialidadValues, { required_error: 'Seleccioná tu especialidad.' }),
  descripcion: z
    .string()
    .trim()
    .min(20, 'Contanos la oportunidad con un poco más de detalle (mínimo 20 caracteres).')
    .max(4000),
  situacion: z.enum(situacionValues).optional().or(z.literal('')),
  necesidades: z.array(z.enum(necesidadValues)).max(17).optional(),
  valorEstimado: z.string().trim().max(80).optional(),
  capitalEstimado: z.string().trim().max(80).optional(),
  plazoEjecucion: z.string().trim().max(80).optional(),
  fechaInicio: z.string().trim().max(40).optional(),
  condicionesPago: z.string().trim().max(200).optional(),
  recursosPropios: z.string().trim().max(400).optional(),
  sinInformacionEconomica: z.boolean().optional(),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: 'Para enviar la consulta tenés que aceptar la política de privacidad.' }),
  }),
  marketingAccepted: z.boolean().optional(),
  website: z.string().max(0).optional().or(z.literal('')),
  startedAt: z.number().optional(),
  sourcePage: z.string().max(200).optional(),
  utmSource: z.string().max(80).optional(),
  utmMedium: z.string().max(80).optional(),
  utmCampaign: z.string().max(80).optional(),
});

export const profileSchema = z.object({
  nombre: z.string().trim().min(3, 'Ingresá tu nombre y apellido.').max(120),
  localidad: z.string().trim().min(2, 'Ingresá tu localidad.').max(120),
  telefono: phoneLike,
  email: z.string().trim().email('Ingresá un correo electrónico válido.').max(160),
  especialidad: z.enum(especialidadValues, { required_error: 'Seleccioná tu especialidad.' }),
  experiencia: z.string().trim().min(10, 'Contanos tu experiencia.').max(2000),
  servicios: z.string().trim().min(10, 'Describí los servicios que realizás.').max(2000),
  herramientas: z.string().trim().max(1500).optional(),
  capacidadOperativa: z.string().trim().max(800).optional(),
  disponibilidad: z.string().trim().max(400).optional(),
  web: z.string().trim().max(200).optional(),
  presentacion: z.string().trim().max(2000).optional(),
  privacyAccepted: z.literal(true, {
    errorMap: () => ({ message: 'Para enviar el perfil tenés que aceptar la política de privacidad.' }),
  }),
  marketingAccepted: z.boolean().optional(),
  website: z.string().max(0).optional().or(z.literal('')),
  startedAt: z.number().optional(),
  sourcePage: z.string().max(200).optional(),
});

export type OpportunityInput = z.infer<typeof opportunitySchema>;
export type ProfileInput = z.infer<typeof profileSchema>;

export function isAllowedFile(file: { type: string; size: number; name: string }) {
  const okType = FILE_LIMITS.accept.includes(file.type as (typeof FILE_LIMITS.accept)[number]);
  const okExt = /\.(jpe?g|png|webp|pdf)$/i.test(file.name);
  return (okType || okExt) && file.size > 0 && file.size <= FILE_LIMITS.maxBytes;
}

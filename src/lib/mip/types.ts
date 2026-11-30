export type MipRecordType = 'oportunidad' | 'perfil' | 'empresa_colaboradora';

export type MipOpportunityStatus =
  | 'nueva'
  | 'pendiente_contacto'
  | 'contactado'
  | 'informacion_insuficiente'
  | 'pendiente_documentacion'
  | 'pendiente_confidencialidad'
  | 'evaluacion_tecnica'
  | 'evaluacion_economica'
  | 'evaluacion_juridica'
  | 'evaluacion_comercial'
  | 'preparacion_propuesta'
  | 'negociacion'
  | 'aprobado'
  | 'rechazado'
  | 'suspendido'
  | 'en_ejecucion'
  | 'finalizado'
  | 'archivado';

export type MipPriority = 'alta' | 'media' | 'exploratoria';

export type CapabilityStatus = 'evaluable' | 'en_desarrollo' | 'proyectada';

export const SITUACIONES_COMERCIALES = [
  { value: 'cliente_interesado', label: 'Tengo un cliente interesado' },
  { value: 'presupuesto_solicitado', label: 'Me solicitaron un presupuesto' },
  { value: 'licitacion', label: 'Tengo una invitación a participar en una licitación' },
  { value: 'negociando', label: 'Estoy negociando una contratación' },
  { value: 'contrato', label: 'Ya tengo un contrato' },
  { value: 'recursos_ejecucion', label: 'Necesito recursos para ejecutar un proyecto' },
  { value: 'idea', label: 'Tengo una idea de negocio' },
  { value: 'otra', label: 'Otra situación' },
] as const;

export const NECESIDADES = [
  { value: 'respaldo_empresarial', label: 'Respaldo empresarial' },
  { value: 'capital_trabajo', label: 'Capital de trabajo' },
  { value: 'financiamiento_materiales', label: 'Financiamiento de materiales' },
  { value: 'herramientas', label: 'Herramientas' },
  { value: 'maquinaria', label: 'Maquinaria' },
  { value: 'personal_especializado', label: 'Personal especializado' },
  { value: 'otros_contratistas', label: 'Otros contratistas' },
  { value: 'gestion_comercial', label: 'Gestión comercial' },
  { value: 'gestion_administrativa', label: 'Gestión administrativa' },
  { value: 'gestion_contractual', label: 'Gestión contractual' },
  { value: 'seguros', label: 'Seguros' },
  { value: 'seguridad_industrial', label: 'Seguridad industrial' },
  { value: 'ingenieria', label: 'Ingeniería' },
  { value: 'supervision', label: 'Supervisión' },
  { value: 'presupuestacion', label: 'Presupuestación' },
  { value: 'desarrollo_empresarial', label: 'Desarrollo empresarial' },
  { value: 'otro', label: 'Otro' },
] as const;

export const ESPECIALIDADES = [
  'Electricista industrial',
  'Electromecánico',
  'Mecánico industrial',
  'Soldador',
  'Tornero',
  'Herrero',
  'Instrumentista',
  'Técnico electrónico',
  'Técnico en automatización',
  'Técnico en mantenimiento',
  'Técnico en refrigeración',
  'Especialista en hidráulica',
  'Especialista en neumática',
  'Montador industrial',
  'Técnico en higiene y seguridad',
  'Especialista en confiabilidad industrial',
  'Especialista en mantenimiento predictivo',
  'Ingeniero',
  'Arquitecto',
  'Profesional de procesos industriales',
  'Contratista / pequeña empresa',
  'Taller / proveedor industrial',
  'Otra especialidad',
] as const;

export const STATUS_LABELS: Record<MipOpportunityStatus, string> = {
  nueva: 'Nueva oportunidad',
  pendiente_contacto: 'Pendiente de contacto',
  contactado: 'Contactado',
  informacion_insuficiente: 'Información insuficiente',
  pendiente_documentacion: 'Pendiente de documentación',
  pendiente_confidencialidad: 'Pendiente de confidencialidad',
  evaluacion_tecnica: 'En evaluación técnica',
  evaluacion_economica: 'En evaluación económica',
  evaluacion_juridica: 'En evaluación jurídica',
  evaluacion_comercial: 'En evaluación comercial',
  preparacion_propuesta: 'En preparación de propuesta',
  negociacion: 'En negociación',
  aprobado: 'Aprobado',
  rechazado: 'Rechazado',
  suspendido: 'Suspendido',
  en_ejecucion: 'En ejecución',
  finalizado: 'Finalizado',
  archivado: 'Archivado',
};

export const STATUS_ORDER: MipOpportunityStatus[] = [
  'nueva',
  'pendiente_contacto',
  'contactado',
  'informacion_insuficiente',
  'pendiente_documentacion',
  'pendiente_confidencialidad',
  'evaluacion_tecnica',
  'evaluacion_economica',
  'evaluacion_juridica',
  'evaluacion_comercial',
  'preparacion_propuesta',
  'negociacion',
  'aprobado',
  'rechazado',
  'suspendido',
  'en_ejecucion',
  'finalizado',
  'archivado',
];

export const CLOSED_STATUSES: MipOpportunityStatus[] = [
  'aprobado',
  'rechazado',
  'suspendido',
  'finalizado',
  'archivado',
];

export type MipAttachment = {
  name: string;
  type: string;
  size: number;
  path?: string;
};

export type MipNote = {
  text: string;
  at: string;
  by?: string;
};

export function necesidadLabel(value: string) {
  return NECESIDADES.find((item) => item.value === value)?.label || value;
}

export function situacionLabel(value: string) {
  return SITUACIONES_COMERCIALES.find((item) => item.value === value)?.label || value;
}

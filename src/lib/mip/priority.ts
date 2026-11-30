const HIGH_SITUATIONS = new Set([
  'cliente_interesado',
  'presupuesto_solicitado',
  'licitacion',
  'negociando',
  'contrato',
  'recursos_ejecucion',
]);

export function derivePriority(input: {
  situacion?: string;
  valorEstimado?: string;
  fechaInicio?: string;
}) {
  if (input.situacion && HIGH_SITUATIONS.has(input.situacion)) return 'alta' as const;
  if (input.valorEstimado || input.fechaInicio) return 'media' as const;
  return 'exploratoria' as const;
}

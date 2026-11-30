import type { CapabilityStatus } from './types';

export const SITUATIONS = [
  {
    title: 'Tengo un trabajo demasiado grande',
    text: 'Contás con los conocimientos y la experiencia, pero necesitás integrar otros profesionales y recursos.',
  },
  {
    title: 'No tengo capital para comenzar',
    text: 'El proyecto requiere materiales, equipamiento o gastos previos que no podés afrontar individualmente.',
  },
  {
    title: 'Necesito una empresa que me respalde',
    text: 'Tu cliente exige documentación empresarial, seguros, capacidad administrativa o determinadas condiciones contractuales.',
  },
  {
    title: 'No tengo toda la maquinaria necesaria',
    text: 'Podés realizar el trabajo, pero necesitás herramientas o equipos que actualmente no tenés.',
  },
  {
    title: 'Necesito formar un equipo',
    text: 'El proyecto requiere especialistas de diferentes disciplinas y una coordinación integral.',
  },
  {
    title: 'No puedo afrontar los plazos de cobro',
    text: 'La industria paga a determinados plazos y necesitás organizar los recursos necesarios para sostener la ejecución.',
  },
  {
    title: 'Quiero presentarme a una licitación',
    text: 'Tenés la capacidad técnica, pero te falta estructura para cumplir los requisitos de contratación.',
  },
  {
    title: 'Quiero hacer crecer mi actividad',
    text: 'Tenés experiencia y clientes, pero necesitás respaldo para desarrollar un emprendimiento de mayor escala.',
  },
] as const;

export const CAPABILITIES: {
  title: string;
  text: string;
  status: CapabilityStatus;
  statusLabel: string;
}[] = [
  {
    title: 'Respaldo empresarial',
    text: 'Evaluamos cómo estructurar proyectos que requieren una organización empresarial de mayor capacidad.',
    status: 'evaluable',
    statusLabel: 'Se puede evaluar',
  },
  {
    title: 'Gestión comercial',
    text: 'Análisis de oportunidades, presupuestación, propuestas comerciales y estrategias de negociación.',
    status: 'evaluable',
    statusLabel: 'Se puede evaluar',
  },
  {
    title: 'Ingeniería y supervisión',
    text: 'Análisis técnico, planificación y seguimiento de proyectos de acuerdo con las capacidades disponibles de MEPROCENT.',
    status: 'evaluable',
    statusLabel: 'Se puede evaluar',
  },
  {
    title: 'Gestión administrativa',
    text: 'Organización de documentación, presupuestos, facturación y seguimiento, según la modalidad real de contratación.',
    status: 'evaluable',
    statusLabel: 'Se puede evaluar',
  },
  {
    title: 'Gestión contractual',
    text: 'Definición de responsabilidades, condiciones comerciales y mecanismos de ejecución.',
    status: 'evaluable',
    statusLabel: 'Se puede evaluar',
  },
  {
    title: 'Integración de especialistas',
    text: 'Conformación de equipos técnicos y vinculación con profesionales que complementen tus capacidades.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    title: 'Capital de trabajo',
    text: 'Evaluación de los recursos económicos necesarios para iniciar y sostener un proyecto. No constituye una oferta de crédito.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    title: 'Alternativas de financiamiento',
    text: 'Análisis de posibles mecanismos de financiación, sujeto a disponibilidad, análisis y aprobación. MEPROCENT no es una entidad financiera.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    title: 'Herramientas y maquinaria',
    text: 'Identificación y coordinación del equipamiento requerido. La disponibilidad se confirma caso por caso.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    title: 'Seguridad y seguros',
    text: 'Evaluación de los requisitos de seguridad industrial, cobertura y documentación correspondiente.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    title: 'Desarrollo empresarial',
    text: 'Acompañamiento para que puedas ampliar progresivamente tu capacidad comercial y productiva.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    title: 'Desarrollo de identidad comercial',
    text: 'Apoyo para que puedas conservar y desarrollar tu propia identidad profesional o empresarial.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
];

export const STEPS = [
  {
    n: '01',
    title: 'Presentás tu oportunidad',
    text: 'Nos contás qué proyecto apareció y qué dificultades tenés para llevarlo adelante. No necesitás identificar inicialmente al cliente.',
  },
  {
    n: '02',
    title: 'Analizamos la oportunidad',
    text: 'Evaluamos los requerimientos técnicos, comerciales, económicos y operativos.',
  },
  {
    n: '03',
    title: 'Identificamos los recursos necesarios',
    text: 'Determinamos qué estructura, herramientas, especialistas, documentación y recursos requiere el proyecto.',
  },
  {
    n: '04',
    title: 'Protegemos la información comercial',
    text: 'Cuando sea necesario compartir información sensible, se podrán establecer previamente acuerdos de confidencialidad y protección de la oportunidad aportada.',
  },
  {
    n: '05',
    title: 'Definimos una propuesta de colaboración',
    text: 'Si el proyecto resulta viable, acordamos los aportes, condiciones económicas, responsabilidades y modalidad de participación.',
  },
  {
    n: '06',
    title: 'Organizamos la ejecución',
    text: 'Integramos los recursos comprometidos y coordinamos el cumplimiento de las condiciones previamente acordadas.',
  },
  {
    n: '07',
    title: 'Evaluamos los resultados',
    text: 'Analizamos el resultado del proyecto y las posibilidades de continuar desarrollando nuevas oportunidades.',
  },
] as const;

export const CASES = [
  {
    title: 'Electricista industrial',
    text: 'Un electricista independiente recibe una solicitud de presupuesto para una instalación industrial. Tiene conocimientos y relación con el cliente, pero necesita materiales, otros especialistas, seguros y capacidad administrativa. MEPROCENT puede evaluar junto con él la estructura necesaria para desarrollar la oportunidad.',
  },
  {
    title: 'Soldador',
    text: 'Un soldador recibe una propuesta para fabricar e instalar una estructura metálica. El trabajo excede su capacidad operativa individual y requiere maquinaria, materiales y personal especializado. MEPROCENT puede analizar alternativas de colaboración.',
  },
  {
    title: 'Técnico de mantenimiento',
    text: 'Un técnico tiene la posibilidad de asumir un servicio de mantenimiento periódico en una industria. Necesita integrar un equipo y sostener las obligaciones administrativas y operativas del contrato. MEPROCENT puede evaluar la viabilidad de estructurar el proyecto conjuntamente.',
  },
  {
    title: 'Contratista con problemas de capital de trabajo',
    text: 'Un pequeño contratista tiene una oportunidad comercial rentable, pero debe comprar materiales antes de cobrar. MEPROCENT puede analizar la estructura económica del proyecto y evaluar alternativas.',
  },
  {
    title: 'Profesional con una oportunidad de licitación',
    text: 'Un profesional recibe una invitación para participar de una contratación industrial, pero no cuenta con todos los recursos y requisitos exigidos. MEPROCENT puede evaluar las posibilidades de participación conjunta.',
  },
  {
    title: 'Pequeña empresa que necesita ampliar su capacidad',
    text: 'Una pequeña empresa recibe una propuesta comercial que supera su capacidad de ejecución. MEPROCENT puede analizar cómo complementar sus recursos técnicos y empresariales.',
  },
] as const;

export const PRINCIPLES = [
  'Tratamiento reservado de las oportunidades.',
  'Protección de la información comercial.',
  'Respeto por los contactos aportados.',
  'Reconocimiento de los aportes técnicos y comerciales.',
  'Transparencia en las condiciones económicas.',
  'Determinación previa de responsabilidades.',
  'Respeto por la identidad profesional.',
  'Ausencia de exclusividad general para presentar una oportunidad.',
  'Protección frente a la elusión comercial, conforme a los acuerdos que se instrumenten.',
] as const;

export const FAQS: { q: string; a: string }[] = [
  {
    q: '¿Tengo que tener una empresa para presentar un proyecto?',
    a: 'No. También pueden presentar oportunidades los técnicos independientes, profesionales y monotributistas.',
  },
  {
    q: '¿Puedo traer un negocio que conseguí por mi cuenta?',
    a: 'Sí. Este es uno de los objetivos principales de Industrial Partners: que el técnico o contratista aporte la oportunidad comercial.',
  },
  {
    q: '¿Tengo que informar quién es mi cliente?',
    a: 'No durante el primer contacto. Inicialmente necesitamos conocer el proyecto y el respaldo que estás buscando.',
  },
  {
    q: '¿MEPROCENT puede quedarse con mi cliente?',
    a: 'Nuestro modelo busca reconocer y proteger las oportunidades comerciales aportadas. Antes de compartir información sensible, podrán establecerse acuerdos específicos de confidencialidad y protección comercial. No formulamos garantías absolutas al margen de los compromisos que se instrumenten.',
  },
  {
    q: '¿Tengo que trabajar exclusivamente con MEPROCENT?',
    a: 'La presentación de una oportunidad no implica exclusividad general. Las condiciones particulares se definirán en cada proyecto.',
  },
  {
    q: '¿Puedo conservar mi propia marca?',
    a: 'La propuesta contempla respetar la identidad profesional y empresarial de los participantes cuando resulte compatible con la modalidad contractual y los requisitos del proyecto.',
  },
  {
    q: '¿MEPROCENT puede financiar mi proyecto?',
    a: 'Podemos evaluar las necesidades económicas y posibles alternativas de financiación. Cualquier aporte estará sujeto a análisis, disponibilidad y aprobación. MEPROCENT no es una entidad financiera ni ofrece préstamos personales.',
  },
  {
    q: '¿Puedo solicitar maquinaria?',
    a: 'Podemos analizar los requerimientos de equipamiento y evaluar alternativas según disponibilidad. No prometemos maquinaria propia para todos los proyectos.',
  },
  {
    q: '¿MEPROCENT puede ayudarme a formar un equipo?',
    a: 'La integración de profesionales y especialistas forma parte de las posibilidades de colaboración, dependiendo de las necesidades del proyecto y de las capacidades disponibles.',
  },
  {
    q: '¿Cómo se distribuyen los beneficios?',
    a: 'Se determinarán previamente según los aportes, responsabilidades, costos y riesgos de cada participante.',
  },
  {
    q: '¿Puedo participar si todavía no tengo una oportunidad comercial?',
    a: 'Sí. Podés presentar tu perfil profesional para futuras posibilidades de colaboración. El registro no implica contratación ni garantía de trabajos.',
  },
  {
    q: '¿Tengo que pagar para presentar mi proyecto?',
    a: 'La consulta inicial no tiene costo. Los servicios específicos que posteriormente puedan acordarse se definirán en cada caso.',
  },
  {
    q: '¿Puedo presentar proyectos desde cualquier provincia?',
    a: 'Sí. MEPROCENT desarrolla su actividad desde San Nicolás de los Arroyos y el corredor industrial del Paraná. La viabilidad operativa y geográfica de cada proyecto se evalúa individualmente. No anunciamos sucursales en otras localidades.',
  },
  {
    q: '¿Se aceptan todos los proyectos?',
    a: 'No. Cada oportunidad será evaluada desde el punto de vista técnico, económico, jurídico y comercial.',
  },
  {
    q: '¿Presentar una oportunidad implica que MEPROCENT ya aceptó el proyecto?',
    a: 'No. La presentación constituye una instancia preliminar de evaluación. No hay aprobación, contratación ni financiamiento automático.',
  },
  {
    q: '¿MEPROCENT es una empresa de préstamos?',
    a: 'No. Industrial Partners es una propuesta de desarrollo empresarial y colaboración industrial.',
  },
  {
    q: '¿MEPROCENT es una agencia de empleo?',
    a: 'No. El objetivo principal es evaluar y desarrollar oportunidades productivas y proyectos empresariales. No somos una bolsa de trabajo ni una agencia de personal eventual.',
  },
  {
    q: '¿Puedo presentar un proyecto si soy monotributista?',
    a: 'Sí. La modalidad contractual se determinará de acuerdo con las características reales de la operación y las obligaciones que correspondan.',
  },
];

export const ECOSYSTEM: {
  code: string;
  name: string;
  text: string;
  status: CapabilityStatus;
  statusLabel: string;
}[] = [
  {
    code: 'BUSINESS',
    name: 'MIP BUSINESS',
    text: 'Gestión comercial y empresarial.',
    status: 'evaluable',
    statusLabel: 'Se puede evaluar',
  },
  {
    code: 'TALENT',
    name: 'MIP TALENT',
    text: 'Identificación y evaluación de capacidades técnicas.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    code: 'MATCH',
    name: 'MIP MATCH',
    text: 'Vinculación entre oportunidades comerciales y capacidades disponibles.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    code: 'CAPITAL',
    name: 'MIP CAPITAL',
    text: 'Evaluación económica de proyectos y vinculación con posibles financiadores.',
    status: 'proyectada',
    statusLabel: 'Proyectada',
  },
  {
    code: 'TOOLS',
    name: 'MIP TOOLS',
    text: 'Herramientas, equipamiento y maquinaria.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    code: 'MOBILITY',
    name: 'MIP MOBILITY',
    text: 'Recursos de movilidad y logística asociados a proyectos.',
    status: 'proyectada',
    statusLabel: 'Proyectada',
  },
  {
    code: 'SAFETY',
    name: 'MIP SAFETY',
    text: 'Seguridad industrial, prevención, indumentaria y elementos de protección.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    code: 'ENGINEERING',
    name: 'MIP ENGINEERING',
    text: 'Ingeniería, planificación y supervisión técnica.',
    status: 'evaluable',
    statusLabel: 'Se puede evaluar',
  },
  {
    code: 'ACADEMY',
    name: 'MIP ACADEMY',
    text: 'Capacitación técnica y empresarial.',
    status: 'proyectada',
    statusLabel: 'Proyectada',
  },
  {
    code: 'GROWTH',
    name: 'MIP GROWTH',
    text: 'Desarrollo y crecimiento de pequeños emprendimientos.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    code: 'IDENTITY',
    name: 'MIP IDENTITY',
    text: 'Acompañamiento en el desarrollo de identidad profesional y comercial.',
    status: 'en_desarrollo',
    statusLabel: 'En desarrollo',
  },
  {
    code: 'SOCIAL',
    name: 'MIP SOCIAL IMPACT',
    text: 'Cooperación institucional y promoción del desarrollo productivo y del trabajo formal.',
    status: 'proyectada',
    statusLabel: 'Proyectada',
  },
];

export const GEO_PRIMARY = [
  'San Nicolás de los Arroyos',
  'Ramallo',
  'Villa Constitución',
  'Rosario',
  'Norte de la provincia de Buenos Aires',
  'Sur de Santa Fe',
  'Corredor industrial del Paraná',
] as const;

export const GEO_FUTURE = [
  'Provincia de Buenos Aires',
  'Santa Fe',
  'Córdoba',
  'Entre Ríos',
  'Neuquén',
  'Mendoza',
  'Otros polos industriales argentinos',
] as const;

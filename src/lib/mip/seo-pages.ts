import { MIP_PATHS } from './constants';

export type SeoSection = {
  h2: string;
  paragraphs: string[];
  bullets?: string[];
};

export type SeoPage = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  intro: string[];
  sections: SeoSection[];
  faqs?: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

export const SEO_PAGES: SeoPage[] = [
  {
    slug: 'respaldo-empresarial',
    path: MIP_PATHS.respaldo,
    title: 'Respaldo empresarial para técnicos y contratistas | MEPROCENT',
    description:
      'Qué significa contar con respaldo empresarial siendo técnico independiente, monotributista o pequeño contratista industrial, y cómo presentar una oportunidad a MEPROCENT.',
    h1: 'Respaldo empresarial para monotributistas y técnicos independientes',
    intro: [
      'Tener oficio, herramientas y clientes no siempre alcanza cuando una industria pide estructura. El respaldo empresarial no es un préstamo ni un empleo: es la posibilidad de evaluar cómo organizar un proyecto que, por sí solo, te queda grande.',
      'MEPROCENT INDUSTRIAL PARTNERS analiza oportunidades aportadas por técnicos independientes, profesionales y pequeños contratistas para ver si se puede integrar la organización, la documentación y los recursos que el trabajo exige.',
    ],
    sections: [
      {
        h2: 'Qué significa contar con respaldo empresarial',
        paragraphs: [
          'En la práctica industrial, “respaldo” suele significar que hay una empresa en condiciones de contratar, facturar, asegurar, coordinar proveedores y responder frente al cliente. El técnico sigue aportando el conocimiento, la relación comercial y la capacidad de ejecución, pero no queda expuesto como si fuera una compañía que todavía no tiene.',
          'No se trata de prestar un CUIT ni de facturar en nombre de otro sin causa. Cada operación debe tener una modalidad contractual real: quién contrata, quién ejecuta, quién factura y quién asume cada riesgo.',
        ],
      },
      {
        h2: 'Por qué un profesional técnicamente capacitado puede necesitar estructura',
        paragraphs: [
          'El cuello de botella rara vez es el saber hacer. Aparece cuando hay que comprar materiales antes de cobrar, incorporar oficios que no tenés, presentar seguros, armar un presupuesto formal o sostener un plazo de obra con personal.',
        ],
        bullets: [
          'El cliente pide una razón social, referencias y cobertura de riesgos.',
          'El monto del trabajo supera el capital disponible.',
          'Hacen falta especialistas de otras disciplinas.',
          'La administración y la facturación no están organizadas para ese contrato.',
        ],
      },
      {
        h2: 'Qué dificultades aparecen al contratar con industrias',
        paragraphs: [
          'Las plantas suelen exigir documentación de proveedores, condiciones de ingreso, seguros, plazos de pago extendidos y responsables técnicos identificables. Un independiente puede hacer el trabajo y, aun así, no cumplir esos requisitos de puerta de entrada.',
        ],
      },
      {
        h2: 'Qué modalidades de colaboración pueden evaluarse',
        paragraphs: [
          'Según el caso, puede analizarse una contratación comercial, una subcontratación, una prestación independiente, una colaboración empresarial o la provisión de recursos. Ninguna figura se aplica en automático. La modalidad tiene que coincidir con lo que realmente ocurre en la obra.',
        ],
      },
      {
        h2: 'Cómo presentar una oportunidad y proteger tus contactos',
        paragraphs: [
          'En el primer contacto no hace falta identificar al cliente. Si más adelante hace falta información sensible, se pueden instrumentar acuerdos de confidencialidad y de protección de la oportunidad aportada. La presentación no implica exclusividad general ni aceptación del proyecto.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿El respaldo empresarial es lo mismo que un socio capitalista?',
        a: 'No necesariamente. Puede haber aportes de organización, ingeniería, administración o recursos, no solo dinero. Cada participación se define por proyecto.',
      },
      {
        q: '¿Sirve si soy monotributista?',
        a: 'Sí podés presentar la oportunidad. La forma de contratar se define según la operación real y las obligaciones que correspondan.',
      },
    ],
    related: [
      { href: MIP_PATHS.proyectos, label: 'Proyectos industriales siendo independiente' },
      { href: MIP_PATHS.socios, label: 'Socios para proyectos' },
      { href: MIP_PATHS.contratistas, label: 'Pequeños contratistas' },
    ],
  },
  {
    slug: 'proyectos-industriales',
    path: MIP_PATHS.proyectos,
    title: 'Cómo encarar un proyecto industrial siendo independiente | MEPROCENT',
    description:
      'Cómo evaluar una obra o servicio industrial de mayor escala cuando sos técnico independiente: recursos, presupuesto, equipo, riesgos y posibles formas de colaboración.',
    h1: 'Cómo encarar grandes proyectos industriales siendo trabajador independiente',
    intro: [
      'Una solicitud de presupuesto grande no es automáticamente un negocio. Es una hipótesis que hay que desarmar: alcance, recursos, plazos, cobro y riesgos. Si el trabajo supera tu estructura, el siguiente paso no es rechazarlo de entrada ni aceptarlo a ciegas.',
    ],
    sections: [
      {
        h2: 'Cómo evaluar una oportunidad de mayor escala',
        paragraphs: [
          'Empezá por describir el trabajo sin nombrar al cliente: qué hay que hacer, en qué plazo, con qué interferencias de planta y qué deja afuera el pedido. Si no podés escribir el alcance en una página, todavía no hay proyecto: hay una conversación incompleta.',
        ],
        bullets: [
          'Alcance técnico y límites del trabajo.',
          'Plazo y ventana de ejecución.',
          'Interferencias de planta, permisos e ingresos.',
          'Qué parte podés hacer vos y qué parte no.',
        ],
      },
      {
        h2: 'Identificación de recursos',
        paragraphs: [
          'Listá materiales, herramientas, oficios, logística, documentación y tiempo de supervisión. El error habitual es presupuestar solo la mano de obra propia y descubrir después que el trabajo necesita un segundo oficio, un equipo o un seguro que no estaba en el número.',
        ],
      },
      {
        h2: 'Presupuestación e integración de equipos',
        paragraphs: [
          'Un presupuesto industrial usable separa materiales, mano de obra, subcontratos, logística, seguros, imprevistos y plazo de validez. Si el trabajo pide varias especialidades, alguien tiene que coordinarlas: no alcanza con sumar precios sueltos.',
        ],
      },
      {
        h2: 'Necesidades financieras y riesgos operativos',
        paragraphs: [
          'El valor del contrato no es el dinero con el que arrancás. Si hay que comprar materiales, movilizar gente y esperar certificaciones, el proyecto puede ser rentable en el papel y inviables en caja. Los riesgos de seguridad, calidad y plazo también hay que nombrarlos antes de comprometerse.',
        ],
      },
      {
        h2: 'Posibilidades de colaboración con MEPROCENT',
        paragraphs: [
          'Si tenés el conocimiento y la oportunidad, podemos evaluar conjuntamente el alcance, los recursos y las condiciones para una posible ejecución. Eso no implica aprobación automática. Es una evaluación técnica, económica y comercial.',
        ],
      },
    ],
    related: [
      { href: MIP_PATHS.financiamiento, label: 'Capital de trabajo del proyecto' },
      { href: MIP_PATHS.equipos, label: 'Integración de equipos' },
      { href: MIP_PATHS.respaldo, label: 'Respaldo empresarial' },
    ],
  },
  {
    slug: 'contratistas-industriales',
    path: MIP_PATHS.contratistas,
    title: 'Respaldo para pequeños contratistas industriales | MEPROCENT',
    description:
      'Limitaciones habituales de pequeños contratistas industriales y cómo evaluar una colaboración para ampliar capacidad de ejecución, documentación y organización.',
    h1: 'Respaldo y desarrollo empresarial para pequeños contratistas industriales',
    intro: [
      'Un contratista chico suele crecer por un cliente que pide más, no por un plan de negocios. El salto duele cuando la demanda supera la cuadrilla, la caja o la carpeta de documentación. Industrial Partners está pensado para esos saltos, no para reemplazar tu empresa.',
    ],
    sections: [
      {
        h2: 'Limitaciones habituales',
        paragraphs: [
          'Capacidad de ejecución finita, dependencia de pocas personas clave, stock de herramientas incompleto, administración casera y dificultad para presentarse ante compras o contratistas principales. Ninguna de esas limitaciones anula el oficio. Sí condicionan qué trabajos se pueden tomar.',
        ],
      },
      {
        h2: 'Capacidad de ejecución y documentación',
        paragraphs: [
          'Antes de ampliar, conviene saber cuántas frentes podés sostener a la vez y qué papeles te piden para entrar a planta. ART, seguros, procedimientos, responsables y entregables no son “burocracia extra”: son parte del costo y del plazo.',
        ],
      },
      {
        h2: 'Organización administrativa y desarrollo de clientes',
        paragraphs: [
          'Presupuestos, órdenes de trabajo, certificaciones y seguimiento de cobranzas marcan la diferencia entre un trabajo hecho y un contrato que se puede repetir. El desarrollo de nuevos clientes industriales también pide continuidad: no alcanza con una visita.',
        ],
      },
      {
        h2: 'Complementación de recursos y ejecución conjunta',
        paragraphs: [
          'A veces el cuello de botella no es comercial: es un oficio que te falta, una máquina o una firma técnica. Evaluar una ejecución conjunta sirve si cada parte aporta algo concreto y las responsabilidades quedan escritas antes de empezar.',
        ],
      },
    ],
    related: [
      { href: MIP_PATHS.desarrollo, label: 'Desarrollo empresarial' },
      { href: MIP_PATHS.maquinaria, label: 'Herramientas y maquinaria' },
      { href: MIP_PATHS.red, label: 'Red de profesionales' },
    ],
  },
  {
    slug: 'financiamiento-proyectos',
    path: MIP_PATHS.financiamiento,
    title: 'Capital de trabajo para proyectos industriales | MEPROCENT',
    description:
      'Qué es el capital de trabajo de una obra industrial, por qué un contrato rentable puede descapitalizarte y qué se evalúa antes de hablar de alternativas económicas.',
    h1: 'Capital de trabajo y alternativas de financiamiento para proyectos industriales',
    intro: [
      'Esta página explica un problema operativo, no una oferta de crédito. MEPROCENT no es una entidad financiera, no otorga préstamos personales y no garantiza financiación. Cualquier aporte económico, si existiera, queda sujeto a análisis, disponibilidad, aprobación y encuadre jurídico.',
      'El objetivo es que un técnico o contratista pueda estimar si un proyecto es ejecutable en caja, no solo en el presupuesto de venta.',
    ],
    sections: [
      {
        h2: 'Qué es el capital de trabajo',
        paragraphs: [
          'Es el dinero que hace falta para comprar, pagar sueldos o subcontratos, trasladarse y sostener la obra hasta que el cliente pague. No es la ganancia. Es el combustible del proyecto.',
        ],
      },
      {
        h2: 'Diferencia entre valor de contrato y recursos para iniciarlo',
        paragraphs: [
          'Un trabajo de diez millones no te entrega diez millones el día uno. Si los materiales se pagan al contado y el cliente certifica a 30, 60 o 90 días, alguien financia esa brecha. Si ese alguien sos vos y no llega, el proyecto se cae aunque el margen sea atractivo.',
        ],
      },
      {
        h2: 'Anticipos, certificaciones y plazos de cobro',
        paragraphs: [
          'Un anticipo reduce la necesidad de caja. Una certificación de avance convierte trabajo hecho en derecho de cobro, no necesariamente en dinero inmediato. Los plazos industriales son parte del diseño económico del contrato, no un detalle administrativo.',
        ],
      },
      {
        h2: 'Crédito comercial y financiación de proveedores',
        paragraphs: [
          'A veces el proveedor acepta plazo, o el cliente entrega materiales. Eso también es estructura económica. No es lo mismo que un préstamo de consumo y no debe comunicarse como tal.',
        ],
      },
      {
        h2: 'Riesgos financieros de una obra rentable',
        paragraphs: [
          'Retrasos de planta, retrabajos, adicionales no escritos, retenciones de garantía y pagos fuera de término pueden evaporar el margen. Por eso la evaluación de una oportunidad incluye números, pero también disciplina contractual.',
        ],
      },
      {
        h2: 'Qué evaluamos en MEPROCENT',
        paragraphs: [
          'Podemos analizar la estructura económica del proyecto y, cuando corresponda, alternativas para integrarla. No publicamos líneas de crédito, tasas ni aprobaciones automáticas. Si el proyecto no cierra, es preferible decirlo antes de comprometer recursos.',
        ],
      },
    ],
    faqs: [
      {
        q: '¿MEPROCENT me presta el dinero de los materiales?',
        a: 'No hay un préstamo automático. Se evalúa el proyecto y, si hubiera algún aporte, se instrumenta según el caso. No ofrecemos créditos personales.',
      },
    ],
    related: [
      { href: MIP_PATHS.proyectos, label: 'Evaluar un proyecto industrial' },
      { href: MIP_PATHS.respaldo, label: 'Respaldo empresarial' },
    ],
  },
  {
    slug: 'socios-para-proyectos',
    path: MIP_PATHS.socios,
    title: 'Socio empresarial para un proyecto industrial | MEPROCENT',
    description:
      'Qué aporta cada parte en una colaboración para una obra industrial, cómo proteger la oportunidad comercial y cómo se definen responsabilidades y beneficios.',
    h1: '¿Necesitás un socio empresarial para desarrollar un proyecto industrial?',
    intro: [
      'A veces no hace falta una sociedad nueva. Hace falta alguien que complemente lo que el proyecto pide: estructura, ingeniería, administración o recursos. El técnico aporta el oficio y, con frecuencia, el cliente. Esa combinación tiene valor y tiene que pactarse antes de revelar datos sensibles.',
    ],
    sections: [
      {
        h2: 'Qué aporta cada participante',
        paragraphs: [
          'Conviene escribirlo en una lista seca: oportunidad comercial, conocimiento técnico, mano de obra, materiales, maquinaria, seguros, facturación, supervisión, financiamiento de caja. Si un aporte no se puede nombrar, no se puede repartir.',
        ],
      },
      {
        h2: 'Cómo estructurar una colaboración',
        paragraphs: [
          'Primero el alcance y los recursos. Después quién contrata con el cliente. Recién ahí se habla de porcentajes. Invertir el orden genera discusiones cuando el trabajo ya empezó.',
        ],
      },
      {
        h2: 'Cómo proteger la oportunidad aportada',
        paragraphs: [
          'No hace falta dar el nombre del cliente en el primer mensaje. Si la conversación avanza, se pueden firmar confidencialidad, no elusión y un acuerdo específico por proyecto. Esos instrumentos existen para reducir el temor —legítimo— de que la empresa se quede con el contacto.',
        ],
      },
      {
        h2: 'Responsabilidades, beneficios y confidencialidad',
        paragraphs: [
          'Los beneficios siguen a los aportes y a los riesgos. Quien asume la contratación, la seguridad o la caja no está en la misma posición que quien solo ejecuta un tramo. La confidencialidad cubre información técnica y comercial; no reemplaza un contrato de participación.',
        ],
      },
      {
        h2: 'Evaluación de viabilidad',
        paragraphs: [
          'Una colaboración tiene sentido si el proyecto es técnico y económicamente viable, si las partes pueden cumplir y si el encuadre jurídico es honesto. Si alguna de esas tres falta, es mejor no forzar el acuerdo.',
        ],
      },
    ],
    related: [
      { href: MIP_PATHS.respaldo, label: 'Respaldo empresarial' },
      { href: MIP_PATHS.equipos, label: 'Formar un equipo técnico' },
    ],
  },
  {
    slug: 'herramientas-maquinaria',
    path: MIP_PATHS.maquinaria,
    title: 'Herramientas y maquinaria para proyectos industriales | MEPROCENT',
    description:
      'Cómo identificar herramientas y maquinaria para una obra industrial, qué alternativas existen cuando no tenés el equipo propio y cómo se evalúa el costo real.',
    h1: 'Herramientas, maquinaria y recursos para proyectos industriales',
    intro: [
      'Falta de maquinaria no es falta de oficio. Es un problema de recursos. Industrial Partners puede ayudar a identificar qué equipo hace falta y qué alternativas existen, según disponibilidad real. No prometemos un parque de máquinas propio para cada especialidad.',
    ],
    sections: [
      {
        h2: 'Identificación de recursos',
        paragraphs: [
          'Separá lo imprescindible de lo conveniente. Un izaje, un generador o un equipo de soldadura específico pueden definir si el trabajo se puede tomar. Una herramienta que usás dos horas no justifica comprar; sí hay que costearla.',
        ],
      },
      {
        h2: 'Alternativas de alquiler, provisión e integración',
        paragraphs: [
          'Alquiler, provisión por el cliente, subcontrato de quien tiene el equipo o integración con otro contratista. Cada camino cambia el costo, el plazo y la responsabilidad. El alquiler barato que no entra a planta no sirve.',
        ],
      },
      {
        h2: 'Organización de costos y requisitos técnicos',
        paragraphs: [
          'Además del valor diario del equipo, están fletes, operadores, seguros, energía, calibración y tiempos muertos. Los requisitos de planta (certificados, habilitaciones, EPP) también forman parte del recurso, no son un trámite posterior.',
        ],
      },
      {
        h2: 'Evaluación según disponibilidad real',
        paragraphs: [
          'Si presentás un proyecto que necesita equipamiento, lo analizamos caso por caso. La disponibilidad no se publica como catálogo. Si no está, se busca una alternativa o se indica que el proyecto no se puede sostener con los recursos actuales.',
        ],
      },
    ],
    related: [
      { href: MIP_PATHS.proyectos, label: 'Encarar el proyecto' },
      { href: MIP_PATHS.contratistas, label: 'Pequeños contratistas' },
    ],
  },
  {
    slug: 'integracion-equipos',
    path: MIP_PATHS.equipos,
    title: 'Cómo formar equipos técnicos para proyectos industriales | MEPROCENT',
    description:
      'Cómo integrar especialidades, coordinar recursos y definir responsabilidades cuando un proyecto industrial no se puede ejecutar con una sola persona u oficio.',
    h1: 'Cómo formar equipos técnicos para desarrollar proyectos industriales',
    intro: [
      'Un proyecto industrial casi nunca cabe en un solo oficio. Electricidad, mecánica, soldadura, izajes, instrumentación y seguridad se pisan entre sí. Armar el equipo es parte del trabajo, no un extra que se resuelve “sobre la marcha”.',
    ],
    sections: [
      {
        h2: 'Integración de especialidades',
        paragraphs: [
          'Definí qué especialidades tocan el alcance y en qué secuencia. Un montaje que necesita soldadura y luego ensayo no se planifica igual que un mantenimiento eléctrico. La integración mala se nota en retrabajo y en accidentes.',
        ],
      },
      {
        h2: 'Planificación y coordinación de recursos',
        paragraphs: [
          'Fechas de planta, materiales, permisos de trabajo y superposición de gremios. Alguien tiene que coordinar. Si nadie tiene esa función, el cliente termina coordinando él —y eso suele salir mal para el contratista.',
        ],
      },
      {
        h2: 'Responsabilidades, seguridad, supervisión y calidad',
        paragraphs: [
          'Cada integrante tiene que saber qué entrega, bajo qué procedimiento y quién valida. Seguridad no es un afiche: es permiso de trabajo, EPP, bloqueos y competencia. La calidad se define con criterio de aceptación, no con “queda bien”.',
        ],
      },
      {
        h2: 'Modalidades de participación',
        paragraphs: [
          'Un especialista puede participar como subcontrato, como integrante de un equipo coordinado o, cuando corresponda, en otra figura jurídica adecuada. El registro en la red de profesionales de MEPROCENT no es una contratación ni una bolsa de empleo.',
        ],
      },
    ],
    related: [
      { href: MIP_PATHS.red, label: 'Red de profesionales' },
      { href: MIP_PATHS.socios, label: 'Colaboración empresarial' },
    ],
  },
  {
    slug: 'desarrollo-empresarial',
    path: MIP_PATHS.desarrollo,
    title: 'Cómo hacer crecer un emprendimiento técnico industrial | MEPROCENT',
    description:
      'Desarrollo comercial, identidad, gestión económica y acceso a proyectos de mayor escala para técnicos independientes y pequeños emprendimientos industriales.',
    h1: 'Cómo hacer crecer tu emprendimiento técnico e industrial',
    intro: [
      'Crecer no es conseguir más changas. Es poder tomar trabajos de otro tamaño sin perder el oficio ni la identidad. MEPROCENT INDUSTRIAL PARTNERS busca acompañar ese proceso: no reemplazar tu marca ni pedirte que abandones tu actividad.',
    ],
    sections: [
      {
        h2: 'Desarrollo comercial e identidad empresarial',
        paragraphs: [
          'Tus clientes te conocen por tu nombre o por el del taller. Eso tiene valor. Una colaboración puntual no debería borrar esa identidad cuando el contrato lo permite. Al mismo tiempo, hay plantas que solo contratan empresas: ahí el respaldo es la puerta de entrada, no un cambio de oficio.',
        ],
      },
      {
        h2: 'Gestión económica y organización de recursos',
        paragraphs: [
          'Separar caja de la casa y caja del trabajo, registrar costos reales y saber cuánto capital exige el próximo contrato. Sin eso, cada obra grande es una apuesta. La organización de herramientas, gente y proveedores es la otra mitad del crecimiento.',
        ],
      },
      {
        h2: 'Acceso a nuevos proyectos y complementación',
        paragraphs: [
          'Hay proyectos que aparecen porque un cliente te elige a vos. Otros pueden surgir más adelante por complementación con otros profesionales. En ambos casos, la red no es una garantía de carga de trabajo: es una base para evaluar capacidades.',
        ],
      },
      {
        h2: 'Crecimiento progresivo',
        paragraphs: [
          'No hace falta armar doce unidades de negocio para tomar el próximo trabajo. Primero se capta la oportunidad, se evalúa y se construye la estructura que ese proyecto necesita. El ecosistema de Industrial Partners se desarrolla en esa dirección, de a una capacidad a la vez.',
        ],
      },
    ],
    related: [
      { href: MIP_PATHS.contratistas, label: 'Pequeños contratistas' },
      { href: MIP_PATHS.respaldo, label: 'Respaldo empresarial' },
      { href: MIP_PATHS.red, label: 'Sumate a la red' },
    ],
  },
];

export function getSeoPage(slug: string) {
  return SEO_PAGES.find((p) => p.slug === slug);
}

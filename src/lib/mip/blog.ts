import { MIP_PATHS } from './constants';

export type BlogArticle = {
  slug: string;
  title: string;
  description: string;
  date: string;
  updated: string;
  author: string;
  tags: string[];
  related: { href: string; label: string }[];
  sections: { h2: string; paragraphs: string[]; bullets?: string[] }[];
  cta: string;
};

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'trabajo-demasiado-grande-para-mi-estructura',
    title: '¿Qué hacer cuando te ofrecen un trabajo demasiado grande para tu estructura?',
    description:
      'Un técnico independiente puede tener el oficio y el cliente, y aun así no poder tomar la obra. Cómo evaluar el salto de escala antes de rechazar o aceptar a ciegas.',
    date: '2026-11-30',
    updated: '2026-11-30',
    author: 'MEPROCENT INDUSTRIAL PARTNERS',
    tags: ['oportunidades', 'respaldo empresarial'],
    related: [
      { href: MIP_PATHS.proyectos, label: 'Encarar un proyecto industrial' },
      { href: MIP_PATHS.respaldo, label: 'Respaldo empresarial' },
    ],
    cta: 'Si este es tu caso, presentá la oportunidad sin identificar al cliente. La evaluamos juntos.',
    sections: [
      {
        h2: 'El problema no es el oficio',
        paragraphs: [
          'Cuando una planta o un contratista principal te pide un trabajo más grande, la primera reacción suele ser binaria: lo tomo o lo dejo. En el medio hay una pregunta más útil: ¿qué parte del trabajo sí puedo sostener y qué parte me falta?',
          'Muchos técnicos independientes en el corredor industrial del Paraná —San Nicolás, Ramallo, Villa Constitución, Rosario— llegan a ese punto con un cliente que ya los conoce. El vínculo existe. Falta estructura.',
        ],
      },
      {
        h2: 'Cómo partir el problema',
        paragraphs: [
          'Escribí el alcance en una hoja, sin el nombre del cliente. Qué hay que hacer, en cuántos días, con qué oficios, con qué materiales y con qué papeles de ingreso. Si no podés listarlo, todavía no sabés si el trabajo es grande o está mal definido.',
        ],
        bullets: [
          'Oficios que no cubrís vos.',
          'Materiales que hay que comprar antes de cobrar.',
          'Equipos que no tenés.',
          'Documentación, seguros y facturación que el cliente exige.',
        ],
      },
      {
        h2: 'Tres caminos, no dos',
        paragraphs: [
          'Rechazar es un camino. Aceptar solo es otro, y suele ser el más caro si la caja o la seguridad no alcanzan. El tercero es armar una colaboración: alguien aporta la organización o los recursos que te faltan, y vos aportás el conocimiento y la oportunidad.',
          'Ese tercer camino no es una agencia de empleo ni un crédito personal. Es una evaluación de proyecto. Puede terminar en un sí, en un no, o en un alcance más chico que sí se puede ejecutar.',
        ],
      },
      {
        h2: 'Qué no hacer',
        paragraphs: [
          'No prometas plazos que dependen de gente que todavía no está. No uses la facturación de un tercero sin un contrato real. No reveles el cliente a cualquiera “para ver si me ayudan”. La oportunidad comercial también es un activo.',
        ],
      },
    ],
  },
  {
    slug: 'respaldo-empresarial-obra-industrial',
    title: '¿Cómo conseguir respaldo empresarial para una obra industrial?',
    description:
      'Qué significa que una empresa te respalde en una obra industrial, qué se evalúa y cómo dar el primer paso sin entregar el cliente.',
    date: '2026-11-30',
    updated: '2026-11-30',
    author: 'MEPROCENT INDUSTRIAL PARTNERS',
    tags: ['respaldo empresarial', 'contratistas'],
    related: [
      { href: MIP_PATHS.respaldo, label: 'Respaldo empresarial' },
      { href: MIP_PATHS.socios, label: 'Socios para proyectos' },
    ],
    cta: 'Si necesitás una empresa que evalúe cómo estructurar tu obra, presentá el proyecto.',
    sections: [
      {
        h2: 'Respaldo no es “alquilar un CUIT”',
        paragraphs: [
          'En el habla cotidiana, a veces se busca una empresa “que facture”. Eso no es respaldo empresarial: es un atajo riesgoso. El respaldo útil es el que permite contratar, organizar, asegurar y ejecutar con responsabilidades claras.',
        ],
      },
      {
        h2: 'Qué suele pedir una industria',
        paragraphs: [
          'Razón social, seguros, procedimientos de seguridad, responsables, plazos de pago y capacidad de reponer si algo sale mal. Un independiente puede ser el mejor técnico de la zona y no pasar ese filtro.',
        ],
      },
      {
        h2: 'Cómo se evalúa un respaldo serio',
        paragraphs: [
          'Se mira el trabajo, no solo la persona. Alcance, recursos, costos, riesgos y modalidad contractual. Recién después se discute quién aparece frente al cliente y cómo se reconocen los aportes.',
          'En MEPROCENT INDUSTRIAL PARTNERS el primer contacto no exige el nombre del cliente. Si hay que profundizar, se pueden instrumentar acuerdos de confidencialidad y de protección de la oportunidad.',
        ],
      },
      {
        h2: 'Qué llevar a esa primera conversación',
        paragraphs: [
          'Especialidad, localidad, una descripción del tipo de trabajo y qué te falta para tomarlo. Con eso alcanza para saber si vale la pena seguir.',
        ],
      },
    ],
  },
  {
    slug: 'tengo-un-cliente-pero-no-puedo-afrontar-el-proyecto',
    title: 'Tengo un cliente, pero no puedo afrontar el proyecto: ¿qué alternativas existen?',
    description:
      'Alternativas reales cuando un cliente industrial te pide un trabajo que supera tu capital, tu equipo o tu documentación, sin perder la relación comercial.',
    date: '2026-11-30',
    updated: '2026-11-30',
    author: 'MEPROCENT INDUSTRIAL PARTNERS',
    tags: ['oportunidades', 'capital de trabajo'],
    related: [
      { href: MIP_PATHS.financiamiento, label: 'Capital de trabajo' },
      { href: MIP_PATHS.presentar, label: 'Presentar el proyecto' },
    ],
    cta: 'No hace falta decir quién es el cliente para empezar. Contanos el proyecto.',
    sections: [
      {
        h2: 'El cliente es parte del valor',
        paragraphs: [
          'Conseguir un cliente industrial lleva años de llegada, de trabajos chicos bien hechos y de confianza. Si el proyecto siguiente te queda grande, el riesgo no es solo perder esa obra: es que otro entre y se quede con la relación.',
        ],
      },
      {
        h2: 'Alternativas que suelen aparecer',
        paragraphs: [
          'Reducir el alcance a lo que sí podés hacer. Pedir que el cliente provea materiales. Subcontratar oficios. Asociarte con otro contratista. Buscar una empresa que evalúe una colaboración. Cada alternativa cambia el margen y el control.',
        ],
        bullets: [
          'Alcance menor: conservás el cliente, perdés volumen.',
          'Materiales del cliente: baja la necesidad de caja, cambia la logística.',
          'Colaboración empresarial: se comparte ejecución y, si se pacta, el resultado.',
        ],
      },
      {
        h2: 'Lo que no es una alternativa',
        paragraphs: [
          'Endeudarte al consumo para comprar materiales de una obra. Prestar o pedir facturación sin contrato. Meter gente sin cobertura. Esos caminos convierten un problema de estructura en un problema laboral, impositivo o de seguridad.',
        ],
      },
      {
        h2: 'Cómo pedir ayuda sin entregar el contacto',
        paragraphs: [
          'Describí el tipo de industria, el tipo de trabajo, el orden de magnitud y lo que te falta. Eso permite una primera opinión. El nombre, la orden de compra y los planos sensibles pueden esperar a un acuerdo de confidencialidad.',
        ],
      },
    ],
  },
  {
    slug: 'asociarse-con-otros-profesionales-para-una-obra',
    title: '¿Cómo asociarse con otros profesionales para ejecutar una obra?',
    description:
      'Qué pactar antes de juntar oficios para una obra industrial: aportes, responsabilidades, cobro y protección de la oportunidad comercial.',
    date: '2026-11-30',
    updated: '2026-11-30',
    author: 'MEPROCENT INDUSTRIAL PARTNERS',
    tags: ['equipos', 'colaboración'],
    related: [
      { href: MIP_PATHS.equipos, label: 'Integración de equipos' },
      { href: MIP_PATHS.socios, label: 'Socio empresarial' },
    ],
    cta: 'Si el proyecto pide más de un oficio, podemos evaluar cómo estructurarlo.',
    sections: [
      {
        h2: 'Juntar amigos no es armar un equipo',
        paragraphs: [
          'Dos buenos oficios pueden hacer un mal contrato si nadie define quién habla con el cliente, quién compra, quién firma y quién cobra. La obra industrial no perdona la informalidad cuando hay plazo, seguridad y adicionales.',
        ],
      },
      {
        h2: 'El acuerdo mínimo antes de empezar',
        paragraphs: [
          'Alcance de cada uno. Precio o criterio de reparto. Quién factura. Quién aporta materiales. Qué pasa si el cliente demora el pago. Qué pasa si hay retrabajo. Quién se queda con el cliente para el próximo trabajo.',
        ],
      },
      {
        h2: 'Seguridad y calidad no se improvisan en el recinto',
        paragraphs: [
          'Permisos de trabajo, EPP, competencias y un criterio de aceptación. Si un integrante no puede entrar a planta, el cronograma entero se cae. Eso hay que saberlo antes, no el lunes a las seis.',
        ],
      },
      {
        h2: 'Cuándo conviene un tercero que organice',
        paragraphs: [
          'Cuando hay más de dos oficios, cuando el cliente pide una sola empresa, o cuando el capital de trabajo no cierra. Ahí la colaboración deja de ser “nos juntamos” y pasa a ser un proyecto con estructura. MEPROCENT puede evaluar ese rol; no reemplaza el criterio de cada profesional ni garantiza que el armado sea viable.',
        ],
      },
    ],
  },
  {
    slug: 'proteger-el-cliente-en-un-proyecto-compartido',
    title: '¿Cómo proteger el cliente que aportás a un proyecto compartido?',
    description:
      'Por qué el temor a perder el cliente es razonable y qué mecanismos existen para proteger una oportunidad comercial antes de compartir información sensible.',
    date: '2026-11-30',
    updated: '2026-11-30',
    author: 'MEPROCENT INDUSTRIAL PARTNERS',
    tags: ['confianza', 'oportunidades'],
    related: [
      { href: MIP_PATHS.socios, label: 'Socios para proyectos' },
      { href: MIP_PATHS.condiciones, label: 'Condiciones de presentación' },
    ],
    cta: 'Podés presentar el proyecto sin nombrar al cliente. La protección comercial se discute antes de los datos sensibles.',
    sections: [
      {
        h2: 'El temor es parte del negocio',
        paragraphs: [
          'Si vos trajiste al cliente, es lógico preguntarse si la empresa más grande va a hablarle directo, va a tomar la obra y te va a dejar afuera. Un modelo de colaboración que no nombra ese temor no es serio.',
        ],
      },
      {
        h2: 'Qué se puede hacer antes de dar el nombre',
        paragraphs: [
          'Describir el trabajo. Acordar que la oportunidad tiene un aportante. Firmar confidencialidad. Pactar no elusión para ese cliente y ese alcance. Recién después compartir contactos, planos o cotizaciones de terceros.',
        ],
      },
      {
        h2: 'Qué no alcanza',
        paragraphs: [
          'Un mensaje de WhatsApp que dice “el cliente es mío”. Un apretón de manos. Una promesa genérica en una web. La protección real es contractual y posterior a una evaluación: no hay garantía absoluta al margen de lo que se firme.',
        ],
      },
      {
        h2: 'Cómo lo encaramos',
        paragraphs: [
          'MEPROCENT INDUSTRIAL PARTNERS registra internamente quién aportó cada oportunidad. El primer formulario no pide la identidad del cliente. Los acuerdos específicos —confidencialidad, marco de colaboración, no elusión, participación por proyecto— se instrumentan cuando la conversación lo requiere y la empresa los tiene aprobados.',
        ],
      },
    ],
  },
  {
    slug: 'capital-de-trabajo-para-una-obra-industrial',
    title: '¿Cómo calcular el capital de trabajo necesario para una obra?',
    description:
      'Cómo estimar el dinero que hace falta para empezar una obra industrial, aunque el contrato sea rentable, y por qué eso no es un crédito personal.',
    date: '2026-11-30',
    updated: '2026-11-30',
    author: 'MEPROCENT INDUSTRIAL PARTNERS',
    tags: ['capital de trabajo', 'rentabilidad'],
    related: [
      { href: MIP_PATHS.financiamiento, label: 'Capital de trabajo y alternativas' },
      { href: MIP_PATHS.proyectos, label: 'Evaluar el proyecto' },
    ],
    cta: 'Si el número de venta cierra pero la caja no, presentá el proyecto para evaluarlo.',
    sections: [
      {
        h2: 'Rentable no quiere decir ejecutable',
        paragraphs: [
          'Podés ganar en el presupuesto y quedarte sin plata en la semana tres. El capital de trabajo es lo que pagás antes de cobrar: materiales, fletes, gente, alquileres, viáticos, seguros y el colchón de demora del cliente.',
        ],
      },
      {
        h2: 'Una cuenta simple, no un modelo bancario',
        paragraphs: [
          'Sumá salidas de caja hasta el primer cobro real. Restá el anticipo, si existe. El resultado es la necesidad mínima. Si el cliente paga a 60 o 90 días, esa curva se alarga. No hace falta ser contador para ver si el número te asusta.',
        ],
        bullets: [
          'Materiales y plazos de pago al proveedor.',
          'Mano de obra y subcontratos durante el primer tramo.',
          'Logística, ingresos a planta y eventuales alquileres.',
          'Retenciones, fondos de reparo y demoras habituales.',
        ],
      },
      {
        h2: 'Esto no es un préstamo personal',
        paragraphs: [
          'Financiar materiales de una obra no es lo mismo que pedir plata para consumo. MEPROCENT no es un banco y no publica ofertas de crédito. Lo que sí se puede hacer es mirar la estructura económica del proyecto y ver si hay una forma honesta de sostenerlo —incluido un no.',
        ],
      },
      {
        h2: 'Qué información ayuda en una evaluación',
        paragraphs: [
          'Orden de magnitud del trabajo, si hay anticipo, de qué vive el plazo de cobro y cuánto podés poner vos. Si no tenés esos datos, también se puede empezar: se marca como información pendiente, no como un sí disfrazado.',
        ],
      },
    ],
  },
];

export function getArticle(slug: string) {
  return BLOG_ARTICLES.find((a) => a.slug === slug);
}

/** Datos de contacto verificados en el sitio público existente. No inventar números. */
export const MIP_CONTACT = {
  companyLegal: 'MEPROCENT Soluciones Industriales SRL',
  companyShort: 'MEPROCENT',
  division: 'MEPROCENT INDUSTRIAL PARTNERS',
  divisionShort: 'Industrial Partners',
  descriptor: 'Respaldo empresarial para técnicos independientes y contratistas industriales',
  slogan: 'Tu conocimiento. Tu oportunidad. Nuestro respaldo.',
  phoneDisplay: '+54 336 432-2386',
  phoneTel: '+543364322386',
  whatsapp: '543364322386',
  email: 'lucianocenturion@meprocent.com.ar',
  city: 'San Nicolás de los Arroyos',
  region: 'Buenos Aires',
  country: 'Argentina',
} as const;

export const MIP_PATHS = {
  home: '/industrial-partners',
  presentar: '/industrial-partners/presentar-proyecto',
  faq: '/industrial-partners/preguntas-frecuentes',
  red: '/industrial-partners/red-de-profesionales',
  blog: '/industrial-partners/blog',
  condiciones: '/industrial-partners/condiciones',
  privacidad: '/privacidad',
  respaldo: '/industrial-partners/respaldo-empresarial',
  proyectos: '/industrial-partners/proyectos-industriales',
  contratistas: '/industrial-partners/contratistas-industriales',
  financiamiento: '/industrial-partners/financiamiento-proyectos',
  socios: '/industrial-partners/socios-para-proyectos',
  maquinaria: '/industrial-partners/herramientas-maquinaria',
  equipos: '/industrial-partners/integracion-equipos',
  desarrollo: '/industrial-partners/desarrollo-empresarial',
} as const;

export const WHATSAPP_MESSAGES = {
  oportunidad:
    'Hola. Estuve viendo la propuesta de MEPROCENT INDUSTRIAL PARTNERS. Soy técnico o contratista independiente y tengo una oportunidad comercial para la que necesito respaldo empresarial. Quisiera conocer las posibilidades de colaboración.',
  red: 'Hola. Quisiera presentar mi perfil profesional y conocer las posibilidades de colaboración con MEPROCENT INDUSTRIAL PARTNERS.',
} as const;

export function whatsappUrl(message: keyof typeof WHATSAPP_MESSAGES) {
  const text = encodeURIComponent(WHATSAPP_MESSAGES[message]);
  return `https://wa.me/${MIP_CONTACT.whatsapp}?text=${text}`;
}

export const MIP_DEFINITION =
  'MEPROCENT INDUSTRIAL PARTNERS es una unidad de negocios argentina orientada al respaldo empresarial de técnicos independientes, profesionales, monotributistas y pequeños contratistas industriales que poseen capacidades técnicas u oportunidades comerciales, pero necesitan una estructura empresarial de mayor escala para desarrollar sus proyectos.';

export const SITE_ORIGIN = 'https://meprocent.com.ar';

export const FILE_LIMITS = {
  maxFiles: 5,
  maxBytes: 4 * 1024 * 1024,
  accept: ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'],
  acceptAttr: '.jpg,.jpeg,.png,.webp,.pdf',
} as const;

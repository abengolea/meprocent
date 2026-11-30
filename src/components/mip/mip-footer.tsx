import Link from 'next/link';
import { MeprocentBrand } from '@/components/logo';
import { MIP_CONTACT, MIP_PATHS } from '@/lib/mip/constants';

const LINKS = [
  { href: MIP_PATHS.home, label: 'Industrial Partners' },
  { href: MIP_PATHS.presentar, label: 'Presentá tu proyecto' },
  { href: MIP_PATHS.red, label: 'Red de profesionales' },
  { href: MIP_PATHS.faq, label: 'Preguntas frecuentes' },
  { href: MIP_PATHS.blog, label: 'Centro de contenidos' },
  { href: MIP_PATHS.respaldo, label: 'Respaldo empresarial' },
  { href: MIP_PATHS.condiciones, label: 'Condiciones' },
  { href: MIP_PATHS.privacidad, label: 'Privacidad' },
  { href: '/', label: 'Ingeniería y servicios' },
  { href: '/acceso', label: 'Portal' },
];

export function MipFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#172636] py-12 text-white/60">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_1.4fr] lg:px-8">
        <div className="flex flex-col gap-3">
          <MeprocentBrand size="md" />
          <p className="font-headline text-sm font-semibold uppercase tracking-wide text-white/85">
            Industrial Partners
          </p>
          <p className="max-w-sm text-sm leading-relaxed">
            Unidad de negocios de {MIP_CONTACT.companyLegal}. {MIP_CONTACT.descriptor}.
          </p>
          <p className="text-xs">
            {MIP_CONTACT.city}, {MIP_CONTACT.region}, {MIP_CONTACT.country}.
          </p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/45">Navegación</p>
          <ul className="mt-4 grid gap-2 sm:grid-cols-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm text-white/70 transition-colors hover:text-primary">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl px-4 text-center text-xs sm:px-6 lg:px-8 lg:text-left">
        © {new Date().getFullYear()} {MIP_CONTACT.companyLegal}. Todos los derechos reservados.
      </p>
    </footer>
  );
}

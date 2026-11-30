'use client';

import * as React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { MeprocentBrand } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { MIP_PATHS } from '@/lib/mip/constants';
import { trackMipEvent } from '@/lib/mip/analytics';

const NAV = [
  { href: `${MIP_PATHS.home}#como-funciona`, label: 'Cómo funciona' },
  { href: MIP_PATHS.faq, label: 'Preguntas' },
  { href: MIP_PATHS.blog, label: 'Contenidos' },
] as const;

export function MipHeader() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,border-color] duration-300',
        pathname !== MIP_PATHS.home || scrolled || open
          ? 'border-b border-white/10 bg-[#14263b]/95 shadow-lg shadow-black/25 backdrop-blur-md'
          : 'bg-transparent',
      )}
    >
      <div className="mx-auto flex h-[5.5rem] max-w-6xl items-center justify-between gap-4 px-4 sm:h-24 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Link href="/" className="flex shrink-0 items-center py-1" onClick={() => setOpen(false)}>
            <MeprocentBrand size="2xl" priority className="max-w-[min(70vw,18rem)] sm:max-w-[22rem]" />
          </Link>
          <span className="hidden h-8 w-px bg-white/20 lg:block" aria-hidden />
          <Link
            href={MIP_PATHS.home}
            className="hidden max-w-[11rem] text-[11px] font-semibold uppercase leading-tight tracking-[0.12em] text-primary lg:block"
            onClick={() => setOpen(false)}
          >
            Industrial Partners
            <span className="mt-0.5 block text-[10px] font-medium tracking-[0.08em] text-white/55">
              Respaldo empresarial
            </span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 xl:flex" aria-label="Industrial Partners">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'text-sm font-medium tracking-wide text-white/80 transition-colors hover:text-primary',
                pathname === item.href && 'text-primary',
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Button asChild variant="outline" size="sm" className="border-white/25 bg-transparent text-white hover:bg-white/10">
            <Link href="/">Ingeniería</Link>
          </Button>
          <Button asChild size="sm" className="font-semibold">
            <Link
              href={MIP_PATHS.presentar}
              onClick={() => trackMipEvent('mip_project_cta_click', { place: 'header' })}
            >
              Presentá tu proyecto
            </Link>
          </Button>
        </div>

        <button
          type="button"
          className="inline-flex h-10 w-10 items-center justify-center rounded-md text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-secondary md:hidden">
          <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4" aria-label="Móvil">
            <Link
              href={MIP_PATHS.home}
              className="rounded-md px-3 py-2.5 text-base font-medium text-primary hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              Industrial Partners | Respaldo empresarial
            </Link>
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-2.5 text-base font-medium text-white/90 hover:bg-white/5"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href={MIP_PATHS.red}
              className="rounded-md px-3 py-2.5 text-base font-medium text-white/90 hover:bg-white/5"
              onClick={() => setOpen(false)}
            >
              Red de profesionales
            </Link>
            <div className="mt-3 flex flex-col gap-2 border-t border-white/10 pt-4">
              <Button asChild variant="outline" className="border-white/25 bg-transparent text-white">
                <Link href="/" onClick={() => setOpen(false)}>
                  Ingeniería y servicios
                </Link>
              </Button>
              <Button asChild>
                <Link href={MIP_PATHS.presentar} onClick={() => setOpen(false)}>
                  Presentá tu proyecto
                </Link>
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

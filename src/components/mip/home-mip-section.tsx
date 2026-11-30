import Link from 'next/link';
import { ChevronRight, Factory, Handshake } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { MIP_CONTACT, MIP_PATHS } from '@/lib/mip/constants';
import { CtaTrackLink } from './cta-track-link';
import { SectionLabel, SectionTitle } from './ui';

export function HomeTwoDoors() {
  return (
    <section className="border-b border-border bg-background py-14 sm:py-16" aria-labelledby="divisiones-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionLabel>Dos puertas de entrada</SectionLabel>
        <h2 id="divisiones-heading" className="font-headline text-3xl font-bold uppercase text-secondary sm:text-4xl">
          Cómo podemos trabajar
        </h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-2">
          <article className="rounded-lg border border-border bg-card p-7">
            <Factory className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <h3 className="mt-4 font-headline text-xl font-semibold uppercase text-secondary">
              MEPROCENT — Ingeniería y Servicios Industriales
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Para industrias y empresas que necesitan contratar servicios técnicos especializados: confiabilidad,
              mantenimiento predictivo e integridad mecánica.
            </p>
            <Button asChild variant="outline" className="mt-5">
              <a href="#servicios">
                Ver servicios
                <ChevronRight className="h-4 w-4" />
              </a>
            </Button>
          </article>
          <article className="rounded-lg border-2 border-primary bg-card p-7 shadow-sm">
            <Handshake className="h-8 w-8 text-primary" strokeWidth={1.5} />
            <h3 className="mt-4 font-headline text-xl font-semibold uppercase text-secondary">
              MEPROCENT — Industrial Partners
            </h3>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">Respaldo empresarial</p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Para técnicos, profesionales independientes y pequeños contratistas que necesitan respaldo empresarial
              para desarrollar proyectos de mayor escala.
            </p>
            <Button asChild className="mt-5 font-semibold">
              <Link href={MIP_PATHS.home}>
                Conocé Industrial Partners
                <ChevronRight className="h-4 w-4" />
              </Link>
            </Button>
          </article>
        </div>
      </div>
    </section>
  );
}

export function HomeMipBand() {
  return (
    <section
      id="industrial-partners"
      className="scroll-mt-24 border-t border-border bg-secondary py-20 text-white sm:py-24"
      aria-labelledby="mip-home-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionLabel>Nueva unidad de negocios</SectionLabel>
        <SectionTitle id="mip-home-heading" className="max-w-3xl text-white">
          ¿Tenés una oportunidad de negocio que no podés afrontar solo?
        </SectionTitle>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75">
          Si sos técnico independiente, monotributista, profesional o pequeño contratista industrial,{' '}
          {MIP_CONTACT.division} te ofrece la posibilidad de evaluar nuevas oportunidades comerciales y desarrollar
          proyectos que requieren una estructura empresarial de mayor escala.
        </p>
        <p className="mt-4 max-w-3xl text-white/70">
          Si tenés el conocimiento, la experiencia y la oportunidad, pero necesitás recursos, organización, equipamiento
          o respaldo empresarial, queremos conocer tu proyecto.
        </p>
        <p className="mt-5 font-headline text-xl font-semibold uppercase text-primary">
          No pierdas una oportunidad de negocio por falta de estructura.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="border-white/30 bg-transparent font-semibold text-white hover:bg-white/10"
          >
            <Link href={MIP_PATHS.home}>Conocé Industrial Partners</Link>
          </Button>
          <Button asChild size="lg" className="font-semibold">
            <CtaTrackLink href={MIP_PATHS.presentar} place="home-band">
              Presentá tu proyecto
            </CtaTrackLink>
          </Button>
        </div>
      </div>
    </section>
  );
}

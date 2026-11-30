import type { Metadata } from 'next';
import { ProfileForm } from '@/components/mip/profile-form';
import { JsonLd, breadcrumbJsonLd } from '@/components/mip/json-ld';
import { MipBreadcrumbs } from '@/components/mip/ui';
import { MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';
import { CtaTrackLink } from '@/components/mip/cta-track-link';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = {
  title: 'Red de profesionales y contratistas industriales',
  description:
    'Presentá tu perfil técnico a la red de MEPROCENT INDUSTRIAL PARTNERS. No es una bolsa de empleo: es una base de capacidades para futuras colaboraciones.',
  alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.red}` },
};

export default function RedPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Industrial Partners', path: MIP_PATHS.home },
          { name: 'Red de profesionales', path: MIP_PATHS.red },
        ])}
      />
      <MipBreadcrumbs
        items={[
          { href: MIP_PATHS.home, label: 'Industrial Partners' },
          { label: 'Red de profesionales' },
        ]}
      />
      <h1 className="mt-6 font-headline text-3xl font-bold uppercase text-secondary sm:text-4xl">
        Red de profesionales y contratistas industriales de MEPROCENT
      </h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        Si todavía no tenés una oportunidad comercial concreta, también queremos conocer tus capacidades. MEPROCENT
        INDUSTRIAL PARTNERS busca construir progresivamente una red de profesionales, técnicos y pequeños contratistas
        que puedan complementar sus conocimientos, desarrollar proyectos y generar nuevas oportunidades productivas.
      </p>
      <div className="mt-6 rounded-md border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
        El registro no implica contratación, incorporación automática ni garantía de oportunidades. No es una agencia de
        empleo ni una bolsa de trabajo.
      </div>
      <p className="mt-4 text-sm">
        Si ya tenés un proyecto concreto,{' '}
        <Button asChild variant="link" className="h-auto p-0">
          <CtaTrackLink href={MIP_PATHS.presentar} place="red">
            presentá la oportunidad
          </CtaTrackLink>
        </Button>
        .
      </p>
      <div className="mt-10">
        <h2 className="font-headline text-xl font-semibold uppercase text-secondary">Presentar mi perfil</h2>
        <div className="mt-6">
          <ProfileForm />
        </div>
      </div>
    </div>
  );
}

import type { Metadata } from 'next';
import { Suspense } from 'react';
import { OpportunityForm } from '@/components/mip/opportunity-form';
import { JsonLd, breadcrumbJsonLd } from '@/components/mip/json-ld';
import { MipBreadcrumbs } from '@/components/mip/ui';
import { MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export const metadata: Metadata = {
  title: 'Presentá tu proyecto industrial',
  description:
    'Contanos tu oportunidad comercial. No hace falta identificar al cliente. MEPROCENT INDUSTRIAL PARTNERS evalúa el respaldo empresarial que necesitás.',
  alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.presentar}` },
};

export default function PresentarProyectoPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Industrial Partners', path: MIP_PATHS.home },
          { name: 'Presentar proyecto', path: MIP_PATHS.presentar },
        ])}
      />
      <MipBreadcrumbs
        items={[
          { href: MIP_PATHS.home, label: 'Industrial Partners' },
          { label: 'Presentar proyecto' },
        ]}
      />
      <h1 className="mt-6 font-headline text-3xl font-bold uppercase text-secondary sm:text-4xl">Contanos tu proyecto</h1>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        Si tenés una oportunidad de negocio y necesitás respaldo empresarial para llevarla adelante, queremos conocerla.
        No necesitás identificar inicialmente a tu cliente. La información será utilizada para evaluar las posibilidades
        de colaboración.
      </p>
      <p className="mt-3 text-sm text-muted-foreground">La consulta inicial no tiene costo. No implica aprobación automática.</p>
      <div className="mt-10">
        <Suspense fallback={<p className="text-sm text-muted-foreground">Cargando formulario…</p>}>
          <OpportunityForm />
        </Suspense>
      </div>
    </div>
  );
}

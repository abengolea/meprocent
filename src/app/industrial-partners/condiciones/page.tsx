import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, breadcrumbJsonLd } from '@/components/mip/json-ld';
import { MipBreadcrumbs } from '@/components/mip/ui';
import { MIP_CONTACT, MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export const metadata: Metadata = {
  title: 'Condiciones de presentación de oportunidades',
  description:
    'Condiciones preliminares para presentar una oportunidad comercial a MEPROCENT INDUSTRIAL PARTNERS. Texto pendiente de revisión jurídica.',
  alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.condiciones}` },
};

export default function CondicionesPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Industrial Partners', path: MIP_PATHS.home },
          { name: 'Condiciones', path: MIP_PATHS.condiciones },
        ])}
      />
      <MipBreadcrumbs
        items={[
          { href: MIP_PATHS.home, label: 'Industrial Partners' },
          { label: 'Condiciones' },
        ]}
      />
      <h1 className="mt-6 font-headline text-3xl font-bold uppercase text-secondary">
        Condiciones de presentación de oportunidades
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">
        Documento informativo de {MIP_CONTACT.companyLegal}. Pendiente de revisión jurídica. No constituye un contrato de
        colaboración ni una oferta de financiamiento.
      </p>
      <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground">
        <section>
          <h2 className="font-headline text-xl font-semibold uppercase text-secondary">1. Carácter de la presentación</h2>
          <p className="mt-2">
            Enviar un formulario o un mensaje implica una solicitud de evaluación preliminar. No hay aceptación del
            proyecto, contratación, exclusividad ni compromiso económico por el solo hecho de presentar la oportunidad.
          </p>
        </section>
        <section>
          <h2 className="font-headline text-xl font-semibold uppercase text-secondary">2. Información del cliente</h2>
          <p className="mt-2">
            No es necesario identificar al cliente en el primer contacto. Si más adelante hace falta información sensible,
            se podrán instrumentar acuerdos de confidencialidad, registro de la oportunidad aportada y cláusulas de no
            elusión, cuando estén aprobados por MEPROCENT.
          </p>
        </section>
        <section>
          <h2 className="font-headline text-xl font-semibold uppercase text-secondary">3. Documentación adjunta</h2>
          <p className="mt-2">
            Quien adjunta archivos declara tener autorización para compartirlos. No se deben enviar documentos
            confidenciales de terceros, DNI, CUIT, claves ni datos bancarios en esta instancia.
          </p>
        </section>
        <section>
          <h2 className="font-headline text-xl font-semibold uppercase text-secondary">4. Evaluación</h2>
          <p className="mt-2">
            Cada oportunidad se analiza en forma técnica, económica, jurídica y comercial. MEPROCENT puede declinar sin
            obligación de expresar causa detallada cuando la operación no sea viable o no corresponda a su actividad.
          </p>
        </section>
        <section>
          <h2 className="font-headline text-xl font-semibold uppercase text-secondary">5. Modalidad contractual</h2>
          <p className="mt-2">
            Si hay acuerdo, se definirá quién contrata, quién ejecuta, quién factura y quién asume cada riesgo. No se
            utiliza esta división para facturación sin causa, intermediación laboral irregular ni elusión de obligaciones.
          </p>
        </section>
        <section>
          <h2 className="font-headline text-xl font-semibold uppercase text-secondary">6. Consulta inicial</h2>
          <p className="mt-2">
            La consulta inicial no tiene costo. Los servicios específicos posteriores se acordarán por escrito.
          </p>
        </section>
        <p>
          Datos personales: ver la{' '}
          <Link href={MIP_PATHS.privacidad} className="text-primary hover:underline">
            política de privacidad
          </Link>
          .
        </p>
      </div>
    </div>
  );
}

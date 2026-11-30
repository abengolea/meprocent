import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteHeader } from '@/components/landing/site-header';
import { MIP_CONTACT, MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: `Cómo ${MIP_CONTACT.companyLegal} trata datos personales en su sitio web y en Industrial Partners. Ley 25.326. Texto pendiente de revisión jurídica.`,
  alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.privacidad}` },
};

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader solid />
      <article className="mx-auto max-w-3xl px-4 py-28 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">MEPROCENT</p>
        <h1 className="mt-3 font-headline text-3xl font-bold uppercase text-secondary">Política de privacidad</h1>
        <p className="mt-4 text-sm text-muted-foreground">
          Responsable: {MIP_CONTACT.companyLegal}, {MIP_CONTACT.city}, {MIP_CONTACT.region}, {MIP_CONTACT.country}. Correo:{' '}
          <a className="text-primary hover:underline" href={`mailto:${MIP_CONTACT.email}`}>
            {MIP_CONTACT.email}
          </a>
          . Teléfono: {MIP_CONTACT.phoneDisplay}. Documento pendiente de revisión jurídica. Se rige por la Ley 25.326 y
          normas complementarias de la República Argentina.
        </p>
        <div className="mt-8 space-y-6 leading-relaxed text-muted-foreground">
          <section>
            <h2 className="font-headline text-xl font-semibold uppercase text-secondary">Finalidad</h2>
            <p className="mt-2">
              Los datos de formularios de Industrial Partners se usan para evaluar oportunidades comerciales o perfiles
              profesionales, contactar al interesado y registrar internamente quién aportó cada oportunidad. Los datos de
              contacto general del sitio se usan para responder consultas de servicios industriales.
            </p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-semibold uppercase text-secondary">Datos solicitados</h2>
            <p className="mt-2">
              Identificación de contacto, localidad, especialidad y descripción de la consulta o del perfil. Los campos
              económicos y los archivos son opcionales. No se piden DNI, CUIT ni datos bancarios en la primera instancia.
            </p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-semibold uppercase text-secondary">Carácter y destinatarios</h2>
            <p className="mt-2">
              Los datos esenciales del formulario de oportunidades son necesarios para evaluar la consulta. No se publican
              perfiles ni oportunidades. El acceso interno queda restringido a responsables autorizados de MEPROCENT.
              Proveedores de hosting o correo pueden intervenir como encargados de tratamiento, sin finalidad comercial
              propia.
            </p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-semibold uppercase text-secondary">Comunicaciones comerciales</h2>
            <p className="mt-2">
              Son optativas y no condicionan el envío de una consulta. Podés revocar esa autorización por el mismo canal
              de contacto.
            </p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-semibold uppercase text-secondary">Derechos</h2>
            <p className="mt-2">
              Podés solicitar acceso, rectificación o supresión escribiendo a {MIP_CONTACT.email}. La Agencia de Acceso a
              la Información Pública es el órgano de control de la Ley 25.326.
            </p>
          </section>
          <section>
            <h2 className="font-headline text-xl font-semibold uppercase text-secondary">Conservación y seguridad</h2>
            <p className="mt-2">
              Se conservan el tiempo necesario para la evaluación y las obligaciones legales aplicables. Se aplican
              medidas razonables de control de acceso, validación de formularios y restricción de archivos. Las
              oportunidades no se exponen en URLs públicas.
            </p>
          </section>
          <p>
            Condiciones de Industrial Partners:{' '}
            <Link href={MIP_PATHS.condiciones} className="text-primary hover:underline">
              presentación de oportunidades
            </Link>
            .
          </p>
        </div>
      </article>
    </div>
  );
}

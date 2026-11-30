import type { Metadata } from 'next';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/mip/json-ld';
import { CtaTrackLink } from '@/components/mip/cta-track-link';
import { MipBreadcrumbs } from '@/components/mip/ui';
import { FAQS } from '@/lib/mip/content';
import { MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export const metadata: Metadata = {
  title: 'Preguntas frecuentes | Industrial Partners',
  description:
    'Respuestas sobre respaldo empresarial, protección del cliente, financiamiento, monotributo y presentación de proyectos a MEPROCENT INDUSTRIAL PARTNERS.',
  alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.faq}` },
};

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Industrial Partners', path: MIP_PATHS.home },
          { name: 'Preguntas frecuentes', path: MIP_PATHS.faq },
        ])}
      />
      <JsonLd data={faqJsonLd(FAQS)} />
      <MipBreadcrumbs
        items={[
          { href: MIP_PATHS.home, label: 'Industrial Partners' },
          { label: 'Preguntas frecuentes' },
        ]}
      />
      <h1 className="mt-6 font-headline text-3xl font-bold uppercase text-secondary sm:text-4xl">Preguntas frecuentes</h1>
      <p className="mt-4 text-muted-foreground">
        Industrial Partners no es una agencia de empleo, una entidad financiera ni un marketplace de changas. Es una
        unidad de negocios para evaluar proyectos productivos reales.
      </p>
      <Accordion type="single" collapsible className="mt-10">
        {FAQS.map((f, i) => (
          <AccordionItem key={f.q} value={`f-${i}`}>
            <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <div className="mt-12">
        <Button asChild className="font-semibold">
          <CtaTrackLink href={MIP_PATHS.presentar} place="faq">
            Presentá tu proyecto
          </CtaTrackLink>
        </Button>
      </div>
    </div>
  );
}

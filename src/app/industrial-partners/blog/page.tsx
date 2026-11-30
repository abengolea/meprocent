import type { Metadata } from 'next';
import Link from 'next/link';
import { JsonLd, breadcrumbJsonLd } from '@/components/mip/json-ld';
import { MipBreadcrumbs } from '@/components/mip/ui';
import { BLOG_ARTICLES } from '@/lib/mip/blog';
import { MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export const metadata: Metadata = {
  title: 'Centro de contenidos para técnicos y contratistas',
  description:
    'Artículos prácticos sobre oportunidades comerciales, respaldo empresarial, capital de trabajo y colaboración para técnicos independientes en Argentina.',
  alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.blog}` },
};

export default function BlogIndexPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Industrial Partners', path: MIP_PATHS.home },
          { name: 'Centro de contenidos', path: MIP_PATHS.blog },
        ])}
      />
      <MipBreadcrumbs
        items={[
          { href: MIP_PATHS.home, label: 'Industrial Partners' },
          { label: 'Centro de contenidos' },
        ]}
      />
      <h1 className="mt-6 font-headline text-3xl font-bold uppercase text-secondary sm:text-4xl">
        Centro de conocimiento industrial
      </h1>
      <p className="mt-4 text-muted-foreground">
        Textos orientados a problemas reales de técnicos independientes y pequeños contratistas. No reemplazan asesoramiento
        jurídico, contable o técnico profesional. Los artículos restantes de la estrategia editorial quedan pendientes de
        revisión.
      </p>
      <ul className="mt-10 space-y-5">
        {BLOG_ARTICLES.map((a) => (
          <li key={a.slug} className="rounded-lg border border-border bg-card p-6">
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              {a.date} · {a.tags.join(' · ')}
            </p>
            <h2 className="mt-2 font-headline text-xl font-semibold uppercase text-secondary">
              <Link href={`${MIP_PATHS.blog}/${a.slug}`} className="hover:text-primary">
                {a.title}
              </Link>
            </h2>
            <p className="mt-2 text-sm text-muted-foreground">{a.description}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

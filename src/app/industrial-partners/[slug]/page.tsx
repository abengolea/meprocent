import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleBody } from '@/components/mip/article-body';
import { JsonLd, articleJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/components/mip/json-ld';
import { MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';
import { SEO_PAGES, getSeoPage } from '@/lib/mip/seo-pages';

export const dynamicParams = false;

export function generateStaticParams() {
  return SEO_PAGES.map((p) => ({ slug: p.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) return {};
  return {
    title: page.title.replace(' | MEPROCENT', ''),
    description: page.description,
    alternates: { canonical: `${SITE_ORIGIN}${page.path}` },
    openGraph: {
      title: page.h1,
      description: page.description,
      locale: 'es_AR',
      type: 'website',
      url: `${SITE_ORIGIN}${page.path}`,
    },
  };
}

export default async function SeoPage({ params }: Props) {
  const { slug } = await params;
  const page = getSeoPage(slug);
  if (!page) notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Industrial Partners', path: MIP_PATHS.home },
          { name: page.h1, path: page.path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: page.h1,
          description: page.description,
          path: page.path,
          date: '2026-11-30',
          updated: '2026-11-30',
        })}
      />
      {page.faqs && <JsonLd data={faqJsonLd(page.faqs)} />}
      <ArticleBody
        breadcrumbs={[
          { href: MIP_PATHS.home, label: 'Industrial Partners' },
          { label: page.h1 },
        ]}
        h1={page.h1}
        intro={page.intro}
        sections={page.sections}
        faqs={page.faqs}
        related={page.related}
        cta="Si esta situación te describe, presentá tu oportunidad. No hace falta identificar al cliente."
      />
    </>
  );
}

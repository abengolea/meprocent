import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ArticleBody } from '@/components/mip/article-body';
import { JsonLd, articleJsonLd, breadcrumbJsonLd } from '@/components/mip/json-ld';
import { BLOG_ARTICLES, getArticle } from '@/lib/mip/blog';
import { MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export const dynamicParams = false;

export function generateStaticParams() {
  return BLOG_ARTICLES.map((a) => ({ slug: a.slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.blog}/${article.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      type: 'article',
      locale: 'es_AR',
      url: `${SITE_ORIGIN}${MIP_PATHS.blog}/${article.slug}`,
    },
  };
}

export default async function BlogArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();
  const path = `${MIP_PATHS.blog}/${article.slug}`;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Industrial Partners', path: MIP_PATHS.home },
          { name: 'Centro de contenidos', path: MIP_PATHS.blog },
          { name: article.title, path },
        ])}
      />
      <JsonLd
        data={articleJsonLd({
          title: article.title,
          description: article.description,
          path,
          date: article.date,
          updated: article.updated,
        })}
      />
      <ArticleBody
        breadcrumbs={[
          { href: MIP_PATHS.home, label: 'Industrial Partners' },
          { href: MIP_PATHS.blog, label: 'Contenidos' },
          { label: article.title },
        ]}
        h1={article.title}
        intro={[]}
        sections={article.sections}
        related={article.related}
        cta={article.cta}
        meta={`Publicado ${article.date} · Actualizado ${article.updated} · ${article.author}`}
      />
    </>
  );
}

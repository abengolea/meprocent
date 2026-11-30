import type { MetadataRoute } from 'next';
import { BLOG_ARTICLES } from '@/lib/mip/blog';
import { MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';
import { SEO_PAGES } from '@/lib/mip/seo-pages';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticPaths = [
    '/',
    MIP_PATHS.home,
    MIP_PATHS.presentar,
    MIP_PATHS.faq,
    MIP_PATHS.red,
    MIP_PATHS.blog,
    MIP_PATHS.condiciones,
    MIP_PATHS.privacidad,
    ...SEO_PAGES.map((p) => p.path),
    ...BLOG_ARTICLES.map((a) => `${MIP_PATHS.blog}/${a.slug}`),
  ];

  return staticPaths.map((path) => ({
    url: `${SITE_ORIGIN}${path === '/' ? '' : path}`,
    lastModified: now,
    changeFrequency: path === '/' || path === MIP_PATHS.home ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : path === MIP_PATHS.home || path === MIP_PATHS.presentar ? 0.9 : 0.7,
  }));
}

import { MIP_CONTACT, MIP_DEFINITION, MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
  );
}

export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: MIP_CONTACT.companyLegal,
    url: SITE_ORIGIN,
    telephone: MIP_CONTACT.phoneTel,
    email: MIP_CONTACT.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: MIP_CONTACT.city,
      addressRegion: MIP_CONTACT.region,
      addressCountry: 'AR',
    },
    department: {
      '@type': 'Organization',
      name: MIP_CONTACT.division,
      description: MIP_DEFINITION,
      url: `${SITE_ORIGIN}${MIP_PATHS.home}`,
    },
  };
}

export function serviceJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: MIP_CONTACT.division,
    serviceType: MIP_CONTACT.descriptor,
    description: MIP_DEFINITION,
    provider: {
      '@type': 'Organization',
      name: MIP_CONTACT.companyLegal,
      url: SITE_ORIGIN,
    },
    areaServed: {
      '@type': 'Country',
      name: 'Argentina',
    },
    url: `${SITE_ORIGIN}${MIP_PATHS.home}`,
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'MEPROCENT', item: SITE_ORIGIN },
      ...items.map((item, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: item.name,
        item: `${SITE_ORIGIN}${item.path}`,
      })),
    ],
  };
}

export function faqJsonLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function articleJsonLd(input: {
  title: string;
  description: string;
  path: string;
  date: string;
  updated: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description,
    datePublished: input.date,
    dateModified: input.updated,
    inLanguage: 'es-AR',
    author: { '@type': 'Organization', name: MIP_CONTACT.division },
    publisher: { '@type': 'Organization', name: MIP_CONTACT.companyLegal },
    mainEntityOfPage: `${SITE_ORIGIN}${input.path}`,
  };
}

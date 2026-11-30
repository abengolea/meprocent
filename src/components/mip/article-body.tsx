import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { MIP_PATHS } from '@/lib/mip/constants';
import { CtaTrackLink } from './cta-track-link';
import { MipBreadcrumbs, SectionTitle } from './ui';

export function ArticleBody({
  breadcrumbs,
  h1,
  intro,
  sections,
  faqs,
  related,
  cta,
  meta,
}: {
  breadcrumbs: { href?: string; label: string }[];
  h1: string;
  intro: string[];
  sections: { h2: string; paragraphs: string[]; bullets?: string[] }[];
  faqs?: { q: string; a: string }[];
  related?: { href: string; label: string }[];
  cta?: string;
  meta?: string;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-10 sm:px-6 lg:px-8">
      <MipBreadcrumbs items={breadcrumbs} />
      {meta && <p className="mt-6 text-xs uppercase tracking-[0.18em] text-muted-foreground">{meta}</p>}
      <h1 className="mt-3 font-headline text-3xl font-bold uppercase leading-tight text-secondary sm:text-4xl">{h1}</h1>
      <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
        {intro.map((p) => (
          <p key={p.slice(0, 48)}>{p}</p>
        ))}
      </div>
      {sections.map((s) => (
        <section key={s.h2} className="mt-10">
          <h2 className="font-headline text-2xl font-semibold uppercase text-secondary">{s.h2}</h2>
          <div className="mt-4 space-y-3 leading-relaxed text-muted-foreground">
            {s.paragraphs.map((p) => (
              <p key={p.slice(0, 48)}>{p}</p>
            ))}
          </div>
          {s.bullets && (
            <ul className="mt-4 list-disc space-y-1 pl-5 text-muted-foreground">
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
      {faqs && faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="font-headline text-2xl font-semibold uppercase text-secondary">Preguntas frecuentes</h2>
          <dl className="mt-4 space-y-4">
            {faqs.map((f) => (
              <div key={f.q}>
                <dt className="font-medium text-foreground">{f.q}</dt>
                <dd className="mt-1 text-muted-foreground">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}
      {related && related.length > 0 && (
        <nav className="mt-10 border-t border-border pt-6" aria-label="Relacionados">
          <p className="text-sm font-semibold uppercase tracking-wide text-muted-foreground">También te puede servir</p>
          <ul className="mt-3 space-y-2">
            {related.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="text-primary hover:underline">
                  {r.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
      <div className="mt-12 rounded-lg border border-primary/30 bg-primary/5 p-6">
        <SectionTitle className="text-xl text-secondary sm:text-2xl lg:text-2xl">Presentá tu proyecto</SectionTitle>
        {cta && <p className="mt-3 text-muted-foreground">{cta}</p>}
        <Button asChild className="mt-5 font-semibold">
          <CtaTrackLink href={MIP_PATHS.presentar} place="article">
            Solicitar evaluación de mi proyecto
          </CtaTrackLink>
        </Button>
      </div>
    </article>
  );
}

import Link from 'next/link';
import {
  Briefcase,
  ChevronRight,
  Factory,
  Handshake,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { MIP_CONTACT, MIP_DEFINITION, MIP_PATHS } from '@/lib/mip/constants';
import {
  CASES,
  CAPABILITIES,
  ECOSYSTEM,
  FAQS,
  GEO_FUTURE,
  GEO_PRIMARY,
  PRINCIPLES,
  SITUATIONS,
  STEPS,
} from '@/lib/mip/content';
import { MipHeroVisual } from './hero-visual';
import { JsonLd, breadcrumbJsonLd, faqJsonLd, organizationJsonLd, serviceJsonLd } from './json-ld';
import { SectionLabel, SectionTitle, StatusPillLight } from './ui';
import { CtaTrackLink } from './cta-track-link';

export function MipLanding() {
  return (
    <div id="top" className="landing-root bg-background text-foreground">
      <JsonLd data={organizationJsonLd()} />
      <JsonLd data={serviceJsonLd()} />
      <JsonLd data={faqJsonLd(FAQS)} />
      <JsonLd data={breadcrumbJsonLd([{ name: 'Industrial Partners', path: MIP_PATHS.home }])} />

      <section
        className="relative isolate -mt-[5.5rem] overflow-hidden bg-[#14263b] pt-[5.5rem] text-white sm:-mt-24 sm:pt-24"
        aria-labelledby="mip-hero-heading"
      >
        <div className="landing-hero-mesh pointer-events-none absolute inset-0" aria-hidden />
        <div className="landing-hero-glow pointer-events-none absolute inset-0" aria-hidden />
        <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />

        <div className="relative mx-auto grid min-h-[calc(100vh-5.5rem)] max-w-6xl items-center gap-12 px-4 py-14 sm:min-h-[calc(100vh-6rem)] sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:px-8 lg:py-20">
          <div className="max-w-xl lg:max-w-none">
            <p className="mb-5 inline-flex items-center gap-2 rounded-sm border border-white/12 bg-white/[0.04] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
              {MIP_CONTACT.division}
            </p>
            <p className="text-sm font-medium text-primary">{MIP_CONTACT.descriptor}</p>
            <h1
              id="mip-hero-heading"
              className="mt-3 font-headline text-[2.05rem] font-bold uppercase leading-[0.97] tracking-tight sm:text-[2.55rem] lg:text-[3.15rem]"
            >
              ¿Tenés una oportunidad de negocio que{' '}
              <span className="bg-gradient-to-r from-primary to-[#ff9a4d] bg-clip-text text-transparent">
                no podés afrontar solo
              </span>
              ?
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/72 sm:text-lg">
              Tenés los conocimientos, la experiencia y los contactos comerciales. Pero cuando aparece un proyecto
              importante, quizás necesitás una estructura empresarial que te permita llevarlo adelante.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/60">
              En MEPROCENT INDUSTRIAL PARTNERS evaluamos oportunidades de negocio aportadas por técnicos independientes,
              profesionales, monotributistas y pequeños contratistas industriales, buscando integrar los recursos
              necesarios para hacerlas posibles.
            </p>
            <p className="mt-5 font-headline text-lg font-semibold uppercase tracking-wide text-white">
              {MIP_CONTACT.slogan}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild size="lg" className="h-12 px-7 text-base font-semibold shadow-lg shadow-primary/30">
                <CtaTrackLink href={MIP_PATHS.presentar} place="hero">
                  Presentá tu proyecto
                  <ChevronRight className="ml-1 h-4 w-4" />
                </CtaTrackLink>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 border-white/25 bg-transparent px-7 text-base font-semibold text-white hover:border-white/40 hover:bg-white/[0.06] hover:text-white"
              >
                <a href="#como-ayudamos">Conocé cómo podemos ayudarte</a>
              </Button>
            </div>
            <p className="mt-6 text-sm text-white/55">
              No necesitás identificar inicialmente a tu cliente ni revelar información comercial sensible.
            </p>
          </div>
          <MipHeroVisual />
        </div>
      </section>

      <section id="problema" className="scroll-mt-24 border-b border-border bg-background py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>El problema</SectionLabel>
          <SectionTitle className="max-w-3xl text-secondary">
            ¿Cuántas oportunidades dejaste pasar por falta de estructura?
          </SectionTitle>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            Muchos técnicos independientes y pequeños contratistas poseen los conocimientos necesarios para desarrollar
            trabajos industriales de mayor envergadura. Sin embargo, las exigencias económicas, administrativas,
            operativas y contractuales de determinados proyectos pueden superar sus posibilidades individuales.
          </p>
          <p className="mt-4 max-w-3xl text-lg font-medium text-foreground">
            Muchas veces no falta conocimiento técnico. Lo que falta es estructura empresarial.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SITUATIONS.map((s) => (
              <li key={s.title} className="rounded-lg border border-border bg-card p-5 shadow-sm">
                <h3 className="font-headline text-base font-semibold uppercase tracking-wide text-secondary">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-medium text-foreground">
            Si te identificás con alguna de estas situaciones, queremos conocer tu oportunidad.
          </p>
          <Button asChild className="mt-4 font-semibold">
            <CtaTrackLink href={MIP_PATHS.presentar} place="problema">
              Contanos tu proyecto
            </CtaTrackLink>
          </Button>
        </div>
      </section>

      <section id="como-ayudamos" className="scroll-mt-24 bg-secondary py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>La solución</SectionLabel>
          <SectionTitle className="max-w-3xl text-white">
            Una estructura empresarial para hacer posibles nuevos negocios
          </SectionTitle>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-white/75">{MIP_DEFINITION}</p>
          <p className="mt-4 max-w-3xl text-white/70">
            Buscamos colaborar con personas y pequeños emprendimientos que poseen experiencia, conocimiento y capacidad
            para generar negocios, pero necesitan respaldo para desarrollar proyectos de mayor envergadura.
          </p>
          <p className="mt-4 max-w-3xl text-lg font-medium text-white">
            No queremos limitarnos a ofrecerte trabajo. Queremos ayudarte a desarrollar tus propios negocios.
          </p>

          <div className="mt-12 grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] sm:items-center">
            {[
              'Tu conocimiento técnico',
              'Tu oportunidad comercial',
              'Respaldo empresarial de MEPROCENT',
            ].map((label, i) => (
              <div key={label} className="contents">
                <div className="rounded-lg border border-white/10 bg-white/[0.04] p-5 text-center">
                  <p className="font-headline text-sm font-semibold uppercase tracking-wide">{label}</p>
                </div>
                {i < 2 && (
                  <p className="hidden text-center font-headline text-2xl text-primary sm:block" aria-hidden>
                    +
                  </p>
                )}
              </div>
            ))}
            <p className="hidden text-center font-headline text-2xl text-primary sm:block" aria-hidden>
              =
            </p>
            <div className="rounded-lg border border-primary/40 bg-primary/10 p-5 text-center sm:col-auto">
              <p className="font-headline text-sm font-semibold uppercase tracking-wide text-primary">
                Proyecto productivo potencialmente viable
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm text-white/50">La viabilidad se evalúa caso por caso. No hay aprobación automática.</p>
        </div>
      </section>

      <section className="border-b border-border py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Elegí tu recorrido</SectionLabel>
          <SectionTitle className="text-secondary">Dos maneras de trabajar con nosotros</SectionTitle>
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <article className="relative rounded-lg border-2 border-primary bg-card p-8 shadow-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">Prioritario</p>
              <div className="mt-3 flex items-center gap-3">
                <Briefcase className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <h3 className="font-headline text-2xl font-semibold uppercase text-secondary">
                  Tengo una oportunidad comercial
                </h3>
              </div>
              <p className="mt-4 text-muted-foreground">
                Ya tengo un cliente, un proyecto, una solicitud de presupuesto o una posibilidad de contratación y
                necesito estructura para aprovecharla.
              </p>
              <Button asChild size="lg" className="mt-6 font-semibold">
                <CtaTrackLink href={MIP_PATHS.presentar} place="recorrido-oportunidad">
                  Presentar una oportunidad
                </CtaTrackLink>
              </Button>
            </article>
            <article className="rounded-lg border border-border bg-card p-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground">Secundario</p>
              <div className="mt-3 flex items-center gap-3">
                <Users className="h-8 w-8 text-primary" strokeWidth={1.5} />
                <h3 className="font-headline text-2xl font-semibold uppercase text-secondary">
                  Quiero desarrollar mi actividad
                </h3>
              </div>
              <p className="mt-4 text-muted-foreground">
                Soy técnico, profesional o contratista independiente y quiero ampliar mis capacidades empresariales,
                conocer otros especialistas y participar en futuras oportunidades.
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                Esto no es una solicitud de empleo ni una bolsa de trabajo.
              </p>
              <Button asChild size="lg" variant="outline" className="mt-6 font-semibold">
                <Link href={MIP_PATHS.red}>Presentar mi perfil profesional</Link>
              </Button>
            </article>
          </div>
        </div>
      </section>

      <section id="capacidades" className="scroll-mt-24 bg-muted/50 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Capacidades</SectionLabel>
          <SectionTitle className="text-secondary">Qué respaldo podemos evaluar</SectionTitle>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Comunicamos estas capacidades según su disponibilidad efectiva. “Se puede evaluar” no es una promesa de
            aprobación. Lo que está en desarrollo o proyectado se indica expresamente.
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map((c) => (
              <li key={c.title} className="flex flex-col rounded-lg border border-border bg-card p-6">
                <StatusPillLight status={c.status} label={c.statusLabel} />
                <h3 className="mt-3 font-headline text-lg font-semibold uppercase tracking-wide text-secondary">
                  {c.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="como-funciona" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Proceso</SectionLabel>
          <SectionTitle className="text-secondary">De una oportunidad comercial a un proyecto industrial</SectionTitle>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="relative rounded-lg border border-border bg-card p-6 pt-10">
                <span className="absolute left-6 top-5 font-headline text-3xl font-bold text-primary/25">{s.n}</span>
                <h3 className="font-headline text-lg font-semibold uppercase text-secondary">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
              </li>
            ))}
            <li className="flex items-center justify-center rounded-lg border border-dashed border-primary/40 bg-primary/5 p-6">
              <Button asChild size="lg" className="font-semibold">
                <CtaTrackLink href={MIP_PATHS.presentar} place="proceso">
                  Quiero presentar una oportunidad
                </CtaTrackLink>
              </Button>
            </li>
          </ol>
        </div>
      </section>

      <section className="border-y border-border bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Ejemplos ilustrativos</SectionLabel>
          <SectionTitle className="text-secondary">Situaciones en las que Industrial Partners puede ayudarte</SectionTitle>
          <p className="mt-4 max-w-3xl text-sm text-muted-foreground">
            Los ejemplos siguientes son hipotéticos e ilustrativos. No representan operaciones efectivamente realizadas
            por MEPROCENT.
          </p>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CASES.map((c) => (
              <li key={c.title} className="rounded-lg border border-border bg-card p-6">
                <h3 className="font-headline text-lg font-semibold uppercase text-secondary">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-10 font-medium text-foreground">
            Una buena oportunidad comercial no debería perderse sin haber evaluado primero cómo hacerla posible.
          </p>
        </div>
      </section>

      <section id="confianza" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_1fr]">
            <div>
              <SectionLabel>Confianza</SectionLabel>
              <SectionTitle className="text-secondary">Tu oportunidad comercial tiene valor</SectionTitle>
              <p className="mt-5 leading-relaxed text-muted-foreground">
                Sabemos que desarrollar una relación comercial requiere tiempo, experiencia, conocimiento y confianza.
                Cuando un técnico o contratista aporta una oportunidad, no solamente aporta capacidad de trabajo: también
                aporta una relación comercial y una posibilidad de negocio.
              </p>
              <p className="mt-4 leading-relaxed text-muted-foreground">
                Nuestro modelo busca reconocer el valor de esos aportes y establecer condiciones claras de colaboración
                antes de asumir compromisos.
              </p>
              <p className="mt-6 rounded-md border border-primary/30 bg-primary/5 p-4 font-medium text-secondary">
                No necesitás decirnos quién es tu cliente para comenzar una primera conversación.
              </p>
            </div>
            <div className="rounded-lg border border-border bg-card p-8">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-6 w-6 text-primary" />
                <h3 className="font-headline text-xl font-semibold uppercase text-secondary">
                  Principios de colaboración
                </h3>
              </div>
              <ul className="mt-6 space-y-2.5 text-sm text-muted-foreground">
                {PRINCIPLES.map((p) => (
                  <li key={p} className="flex gap-2">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs text-muted-foreground">
                Los acuerdos de confidencialidad, marco de colaboración, no elusión y participación por proyecto se
                instrumentan cuando corresponde y están aprobados por MEPROCENT. No formulamos garantías absolutas al
                margen de esos compromisos.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-secondary py-20 text-white sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Handshake className="mt-1 h-8 w-8 shrink-0 text-primary" />
            <div>
              <SectionLabel>Identidad</SectionLabel>
              <SectionTitle className="text-white">Queremos ayudarte a crecer, no reemplazar tu identidad</SectionTitle>
              <p className="mt-5 max-w-3xl leading-relaxed text-white/75">
                Podés continuar desarrollando tu actividad, conservar tus relaciones comerciales y mantener tu identidad
                profesional o empresarial, cuando ello resulte compatible con la modalidad contractual de cada operación.
              </p>
              <p className="mt-4 max-w-3xl font-medium text-white">
                No buscamos que abandones tu emprendimiento. Buscamos que puedas ampliar tus posibilidades.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="scroll-mt-24 py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Preguntas frecuentes</SectionLabel>
          <SectionTitle className="text-secondary">Consultas habituales</SectionTitle>
          <Accordion type="single" collapsible className="mt-10">
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`f-${i}`}>
                <AccordionTrigger className="text-left font-medium">{f.q}</AccordionTrigger>
                <AccordionContent className="text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
          <p className="mt-8 text-sm">
            <Link href={MIP_PATHS.faq} className="font-medium text-primary hover:underline">
              Ver todas las preguntas frecuentes
            </Link>
          </p>
        </div>
      </section>

      <section className="border-t border-border bg-muted/40 py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionLabel>Visión de desarrollo</SectionLabel>
          <SectionTitle className="text-secondary">Ecosistema Industrial Partners</SectionTitle>
          <p className="mt-4 max-w-3xl text-muted-foreground">
            Doce unidades funcionales previstas como estructura de sostén del modelo. No son empresas independientes ni
            servicios todos operativos hoy. Se desarrollan según la demanda real captada.
          </p>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ECOSYSTEM.map((u) => (
              <li key={u.code} className="rounded-lg border border-border bg-card p-5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-headline text-sm font-bold uppercase tracking-wide text-secondary">{u.name}</p>
                  <StatusPillLight status={u.status} label={u.statusLabel} />
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{u.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-start gap-4">
            <Factory className="mt-1 h-7 w-7 shrink-0 text-primary" />
            <div>
              <SectionLabel>Cobertura</SectionLabel>
              <SectionTitle className="text-secondary">Corredor industrial, evaluación nacional</SectionTitle>
              <p className="mt-4 max-w-3xl text-muted-foreground">
                El desarrollo comercial comienza en el corredor industrial de San Nicolás y su zona de influencia. Se
                pueden recibir consultas de todo el país; la ejecución de cada proyecto se evalúa geográficamente. No
                anunciamos oficinas ni sucursales donde no hay presencia efectiva.
              </p>
              <p className="mt-6 text-sm font-medium text-foreground">Zona de desarrollo inicial</p>
              <p className="mt-2 text-sm text-muted-foreground">{GEO_PRIMARY.join(' · ')}</p>
              <p className="mt-6 text-sm font-medium text-foreground">Futuras evaluaciones posibles</p>
              <p className="mt-2 text-sm text-muted-foreground">{GEO_FUTURE.join(' · ')}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-secondary py-16 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <p className="font-headline text-2xl font-bold uppercase">{MIP_CONTACT.slogan}</p>
            <p className="mt-2 text-white/70">Unidad de negocios de {MIP_CONTACT.companyLegal}.</p>
          </div>
          <Button asChild size="lg" className="font-semibold">
            <CtaTrackLink href={MIP_PATHS.presentar} place="cierre">
              Presentá tu proyecto
            </CtaTrackLink>
          </Button>
        </div>
      </section>
    </div>
  );
}

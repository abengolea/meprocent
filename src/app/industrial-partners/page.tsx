import type { Metadata } from 'next';
import { MipLanding } from '@/components/mip/mip-landing';
import { LandingViewTracker } from '@/components/mip/landing-view-tracker';
import { MIP_CONTACT, MIP_PATHS, SITE_ORIGIN } from '@/lib/mip/constants';

export const metadata: Metadata = {
  title: 'Respaldo empresarial para técnicos y contratistas',
  description:
    '¿Tenés un proyecto industrial que no podés afrontar solo? Evaluamos oportunidades de técnicos independientes y contratistas que necesitan respaldo empresarial.',
  alternates: { canonical: `${SITE_ORIGIN}${MIP_PATHS.home}` },
  openGraph: {
    title: `${MIP_CONTACT.slogan} | MEPROCENT`,
    description:
      'Si tenés una oportunidad comercial y necesitás estructura empresarial para llevarla adelante, conocé MEPROCENT INDUSTRIAL PARTNERS.',
    locale: 'es_AR',
    type: 'website',
    url: `${SITE_ORIGIN}${MIP_PATHS.home}`,
  },
};

export default function IndustrialPartnersPage() {
  return (
    <>
      <LandingViewTracker page="landing" />
      <MipLanding />
    </>
  );
}

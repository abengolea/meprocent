'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MessageCircle } from 'lucide-react';
import { MIP_PATHS, whatsappUrl } from '@/lib/mip/constants';
import { trackMipEvent } from '@/lib/mip/analytics';

export function MipDock() {
  const pathname = usePathname();
  const isForm = pathname?.includes('presentar-proyecto') || pathname?.includes('red-de-profesionales');
  const wa = pathname?.includes('red-de-profesionales') ? whatsappUrl('red') : whatsappUrl('oportunidad');

  if (isForm) {
    return (
      <div className="pointer-events-none fixed bottom-4 right-4 z-40">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="pointer-events-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/25 hover:bg-[#1ebe5a]"
          aria-label="WhatsApp"
          onClick={() => trackMipEvent('mip_whatsapp_click', { place: 'dock-form' })}
        >
          <MessageCircle className="h-5 w-5" aria-hidden />
        </a>
      </div>
    );
  }

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 p-3 md:p-4">
      <div className="pointer-events-auto mx-auto flex max-w-lg items-center gap-2 rounded-lg border border-white/10 bg-[#14263b]/95 p-2 shadow-xl shadow-black/30 backdrop-blur-md md:ml-auto md:mr-4 md:w-fit md:max-w-none">
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md bg-[#25D366] px-3 text-sm font-semibold text-white hover:bg-[#1ebe5a] md:flex-none md:px-4"
          onClick={() => trackMipEvent('mip_whatsapp_click', { place: 'dock' })}
        >
          <MessageCircle className="h-4 w-4" aria-hidden />
          WhatsApp
        </a>
        <Link
          href={MIP_PATHS.presentar}
          className="inline-flex h-11 flex-[1.4] items-center justify-center rounded-md bg-primary px-3 text-sm font-semibold text-white hover:bg-primary/90 md:flex-none md:px-5"
          onClick={() => trackMipEvent('mip_project_cta_click', { place: 'dock' })}
        >
          Presentá tu proyecto
        </Link>
      </div>
    </div>
  );
}

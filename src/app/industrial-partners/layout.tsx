import type { ReactNode } from 'react';
import { MipDock } from '@/components/mip/mip-dock';
import { MipFooter } from '@/components/mip/mip-footer';
import { MipHeader } from '@/components/mip/mip-header';

export default function IndustrialPartnersLayout({ children }: { children: ReactNode }) {
  return (
    <div className="landing-root min-h-screen bg-background pb-20 text-foreground">
      <MipHeader />
      <div className="pt-[5.5rem] sm:pt-24">{children}</div>
      <MipFooter />
      <MipDock />
    </div>
  );
}

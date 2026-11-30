'use client';

import { useEffect } from 'react';
import { trackMipEvent } from '@/lib/mip/analytics';

export function LandingViewTracker({ page }: { page: string }) {
  useEffect(() => {
    trackMipEvent('mip_landing_view', { page });
  }, [page]);
  return null;
}

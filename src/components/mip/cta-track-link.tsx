'use client';

import * as React from 'react';
import Link from 'next/link';
import { trackMipEvent } from '@/lib/mip/analytics';

type Props = React.ComponentProps<typeof Link> & { place: string };

export const CtaTrackLink = React.forwardRef<HTMLAnchorElement, Props>(function CtaTrackLink(
  { href, place, children, className, onClick, ...props },
  ref,
) {
  return (
    <Link
      ref={ref}
      href={href}
      className={className}
      onClick={(event) => {
        trackMipEvent('mip_project_cta_click', { place });
        onClick?.(event);
      }}
      {...props}
    >
      {children}
    </Link>
  );
});

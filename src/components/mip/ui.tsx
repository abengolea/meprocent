import type { ReactNode } from 'react';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { CapabilityStatus } from '@/lib/mip/types';

export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p className={cn('mb-3 text-xs font-semibold uppercase tracking-[0.28em] text-primary', className)}>
      {children}
    </p>
  );
}

export function SectionTitle({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <h2
      id={id}
      className={cn(
        'font-headline text-3xl font-bold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-[2.65rem]',
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function StatusPill({ status, label }: { status: CapabilityStatus; label: string }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
        status === 'evaluable' && 'bg-primary/15 text-primary',
        status === 'en_desarrollo' && 'bg-white/10 text-white/70',
        status === 'proyectada' && 'border border-white/15 text-white/50',
      )}
    >
      {label}
    </span>
  );
}

export function StatusPillLight({ status, label }: { status: CapabilityStatus; label: string }) {
  return (
    <span
      className={cn(
        'inline-flex rounded-sm px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider',
        status === 'evaluable' && 'bg-primary/10 text-primary',
        status === 'en_desarrollo' && 'bg-muted text-muted-foreground',
        status === 'proyectada' && 'border border-border text-muted-foreground',
      )}
    >
      {label}
    </span>
  );
}

export function MipBreadcrumbs({ items }: { items: { href?: string; label: string }[] }) {
  return (
    <nav aria-label="Migas de pan" className="text-sm text-muted-foreground">
      <ol className="flex flex-wrap items-center gap-1">
        <li>
          <Link href="/" className="hover:text-primary">
            MEPROCENT
          </Link>
        </li>
        {items.map((item) => (
          <li key={item.label} className="flex items-center gap-1">
            <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden />
            {item.href ? (
              <Link href={item.href} className="hover:text-primary">
                {item.label}
              </Link>
            ) : (
              <span className="text-foreground">{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function FieldError({ children }: { children?: ReactNode }) {
  if (!children) return null;
  return <p className="mt-1 text-sm text-destructive">{children}</p>;
}

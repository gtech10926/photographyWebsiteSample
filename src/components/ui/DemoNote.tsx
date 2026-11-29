import { Info } from 'lucide-react';
import type { ReactNode } from 'react';

/** Small, unobtrusive label used to mark demo content honestly. */
export function DemoNote({ children, dark, className = '' }: { children: ReactNode; dark?: boolean; className?: string }) {
  return (
    <p className={`inline-flex items-start gap-2 text-xs leading-relaxed ${dark ? 'text-ivory/50' : 'text-ink-muted/80'} ${className}`}>
      <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold" aria-hidden />
      <span>{children}</span>
    </p>
  );
}

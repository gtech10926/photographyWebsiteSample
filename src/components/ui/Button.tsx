import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'gold' | 'outline' | 'outline-light' | 'ghost' | 'danger';
type Size = 'sm' | 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 font-sans font-semibold uppercase tracking-[0.18em] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed select-none whitespace-nowrap';

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-ivory hover:bg-gold-dark',
  gold: 'bg-gold text-ink hover:bg-gold-light',
  outline: 'border border-ink/80 text-ink hover:bg-ink hover:text-ivory',
  'outline-light': 'border border-ivory/70 text-ivory hover:bg-ivory hover:text-ink',
  ghost: 'text-ink hover:text-gold-dark',
  danger: 'bg-cal-booked text-white hover:brightness-110',
};

const sizes: Record<Size, string> = {
  sm: 'text-[10px] px-4 py-2.5',
  md: 'text-[11px] px-6 py-3.5',
  lg: 'text-xs px-8 py-4',
};

interface Common {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', className = '') =>
  `${base} ${variants[variant]} ${sizes[size]} ${className}`;

export const Button = forwardRef<HTMLButtonElement, Common & ButtonHTMLAttributes<HTMLButtonElement>>(
  ({ variant = 'primary', size = 'md', className = '', children, type = 'button', ...rest }, ref) => (
    <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...rest}>
      {children}
    </button>
  ),
);
Button.displayName = 'Button';

export function LinkButton({ variant = 'primary', size = 'md', className = '', children, ...rest }: Common & AnchorHTMLAttributes<HTMLAnchorElement>) {
  const external = rest.href?.startsWith('http');
  return (
    <a
      className={buttonClass(variant, size, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {children}
    </a>
  );
}

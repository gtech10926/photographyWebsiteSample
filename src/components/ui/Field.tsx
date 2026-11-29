import { useId } from 'react';
import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';

interface WrapProps {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  dark?: boolean;
  children: (id: string, describedBy?: string) => ReactNode;
  className?: string;
}

function Wrap({ label, error, required, hint, dark, children, className = '' }: WrapProps) {
  const id = useId();
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  const describedBy = [error ? errId : '', hint ? hintId : ''].filter(Boolean).join(' ') || undefined;
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className={`text-[10px] font-semibold uppercase tracking-[0.22em] ${dark ? 'text-ivory/70' : 'text-ink-muted'}`}>
        {label}
        {required && <span className="ml-1 text-gold" aria-hidden>*</span>}
      </label>
      {children(id, describedBy)}
      {hint && !error && <p id={hintId} className={`text-xs ${dark ? 'text-ivory/50' : 'text-ink-muted/80'}`}>{hint}</p>}
      {error && <p id={errId} role="alert" className="text-xs font-medium text-cal-booked">{error}</p>}
    </div>
  );
}

const fieldClass = (error?: string, dark?: boolean) =>
  `w-full rounded-none border-0 border-b bg-transparent px-0 py-3 text-[15px] outline-none transition-colors placeholder:opacity-40 focus:ring-0 ${
    dark ? 'text-ivory placeholder:text-ivory border-ivory/25 focus:border-gold' : 'text-ink placeholder:text-ink border-ink/20 focus:border-gold-dark'
  } ${error ? '!border-cal-booked' : ''}`;

type Base = { label: string; error?: string; hint?: string; dark?: boolean; wrapClass?: string };

export function TextField({ label, error, hint, dark, wrapClass, required, ...rest }: Base & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <Wrap label={label} error={error} hint={hint} dark={dark} required={required} className={wrapClass}>
      {(id, d) => <input id={id} aria-invalid={!!error} aria-describedby={d} aria-required={required} className={fieldClass(error, dark)} {...rest} />}
    </Wrap>
  );
}

export function SelectField({ label, error, hint, dark, wrapClass, required, children, ...rest }: Base & SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <Wrap label={label} error={error} hint={hint} dark={dark} required={required} className={wrapClass}>
      {(id, d) => (
        <select id={id} aria-invalid={!!error} aria-describedby={d} aria-required={required} className={`${fieldClass(error, dark)} cursor-pointer appearance-none bg-[length:12px] bg-[right_4px_center] bg-no-repeat`} style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23b8935a' stroke-width='1.5' fill='none'/%3E%3C/svg%3E")` }} {...rest}>
          {children}
        </select>
      )}
    </Wrap>
  );
}

export function TextAreaField({ label, error, hint, dark, wrapClass, required, ...rest }: Base & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <Wrap label={label} error={error} hint={hint} dark={dark} required={required} className={wrapClass}>
      {(id, d) => <textarea id={id} aria-invalid={!!error} aria-describedby={d} aria-required={required} rows={4} className={`${fieldClass(error, dark)} resize-y`} {...rest} />}
    </Wrap>
  );
}

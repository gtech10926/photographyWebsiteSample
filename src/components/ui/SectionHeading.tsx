import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface Props {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  dark?: boolean;
  id?: string;
}

export function SectionHeading({ eyebrow, title, intro, align = 'left', dark, id }: Props) {
  const center = align === 'center';
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''}`}>
      <p className={`mb-5 flex items-center gap-4 text-[11px] font-semibold uppercase tracking-widest2 ${dark ? 'text-gold-light' : 'text-gold-dark'} ${center ? 'justify-center' : ''}`}>
        <span className="h-px w-10 bg-current opacity-60" aria-hidden />
        {eyebrow}
        {center && <span className="h-px w-10 bg-current opacity-60" aria-hidden />}
      </p>
      <h2 id={id} className={`font-serif text-[2.6rem] font-light leading-[1.05] sm:text-5xl lg:text-6xl ${dark ? 'text-ivory' : 'text-ink'}`}>
        {title}
      </h2>
      {intro && <p className={`mt-6 text-base leading-relaxed sm:text-lg ${dark ? 'text-ivory/65' : 'text-ink-muted'} ${center ? 'mx-auto max-w-2xl' : 'max-w-2xl'}`}>{intro}</p>}
    </Reveal>
  );
}

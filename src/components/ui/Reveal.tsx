import { useEffect, useRef, useState } from 'react';
import type { ElementType, ReactNode } from 'react';

interface Props {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: ElementType;
  /** up: fade up (default) · wipe: image curtain reveal · zoom: scale + focus pull */
  variant?: 'up' | 'wipe' | 'zoom';
}

/** Fades content up once when it scrolls into view. Respects prefers-reduced-motion via CSS. */
export function Reveal({ children, className = '', delay = 0, as: Tag = 'div', variant = 'up' }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${variant !== 'up' ? `reveal-${variant}` : ''} ${shown ? 'is-visible' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

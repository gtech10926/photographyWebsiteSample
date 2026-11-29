import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { PortfolioItem } from '@/types';
import { img } from '@/lib/images';
import { portfolioCategories } from '@/data/portfolio';
import { useLockBody } from '@/hooks/useScrolled';

interface Props {
  items: PortfolioItem[];
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}

const label = (c: string) => portfolioCategories.find((x) => x.id === c)?.label ?? c;

export function Lightbox({ items, index, onClose, onIndex }: Props) {
  const open = index !== null;
  const item = open ? items[index] : null;
  const [loaded, setLoaded] = useState(false);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  useLockBody(open);

  const prev = useCallback(() => index !== null && onIndex((index - 1 + items.length) % items.length), [index, items.length, onIndex]);
  const next = useCallback(() => index !== null && onIndex((index + 1) % items.length), [index, items.length, onIndex]);

  useEffect(() => setLoaded(false), [index]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') prev();
      if (e.key === 'ArrowRight') next();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      lastFocus.current?.focus();
    };
  }, [open, onClose, prev, next]);

  // Preload neighbours for instant navigation
  useEffect(() => {
    if (index === null) return;
    [index - 1, index + 1].forEach((i) => {
      const it = items[(i + items.length) % items.length];
      if (it) new Image().src = img(it.image, 1800);
    });
  }, [index, items]);

  if (!item || index === null) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex animate-fadeIn flex-col bg-ink/[0.97] text-ivory"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — image ${index + 1} of ${items.length}`}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) (dx > 0 ? prev : next)();
        touchX.current = null;
      }}
    >
      <div className="flex items-center justify-between px-5 py-4 sm:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.3em] text-ivory/60">
          {String(index + 1).padStart(2, '0')} <span className="text-ivory/30">/ {String(items.length).padStart(2, '0')}</span>
        </p>
        <button ref={closeRef} onClick={onClose} className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold" aria-label="Close lightbox">
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 sm:px-20" onClick={(e) => e.target === e.currentTarget && onClose()}>
        {!loaded && <div className="absolute h-8 w-8 animate-spin rounded-full border border-ivory/20 border-t-gold" aria-hidden />}
        <img
          key={item.id}
          src={img(item.image, 1800, { q: 80 })}
          srcSet={`${img(item.image, 1000)} 1000w, ${img(item.image, 1800, { q: 80 })} 1800w, ${img(item.image, 2400, { q: 80 })} 2400w`}
          sizes="90vw"
          alt={`${item.title} — ${item.caption}`}
          onLoad={() => setLoaded(true)}
          className={`max-h-full max-w-full object-contain shadow-2xl transition-opacity duration-500 ${loaded ? 'opacity-100' : 'opacity-0'}`}
        />
        <button onClick={prev} className="absolute left-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/40 text-ivory/80 backdrop-blur transition hover:bg-gold hover:text-ink sm:left-6" aria-label="Previous image">
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button onClick={next} className="absolute right-2 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-ink/40 text-ivory/80 backdrop-blur transition hover:bg-gold hover:text-ink sm:right-6" aria-label="Next image">
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      <div className="px-5 pb-6 pt-4 text-center sm:px-8">
        <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-gold">{label(item.category)}{item.location ? ` · ${item.location}` : ''}</p>
        <h3 className="mt-2 font-serif text-2xl font-light sm:text-3xl">{item.title}</h3>
        <p className="mt-1 text-sm text-ivory/60">{item.caption}</p>
      </div>
    </div>
  );
}

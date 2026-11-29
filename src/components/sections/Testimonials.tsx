import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { testimonials } from '@/data/content';
import { img } from '@/lib/images';
import { Reveal } from '@/components/ui/Reveal';
import { DemoNote } from '@/components/ui/DemoNote';

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = testimonials.length;
  const t = testimonials[i];

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 8000);
    return () => clearInterval(id);
  }, [paused, n]);

  return (
    <section
      id="testimonials"
      className="grain relative overflow-hidden bg-ink py-28 text-ivory sm:py-36"
      aria-labelledby="testimonials-title"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {testimonials.map((x, k) => (
        <img key={x.id} src={img(x.image, 1600, { q: 55 })} alt="" aria-hidden loading="lazy" className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-[1500ms] ${k === i ? 'opacity-25' : 'opacity-0'}`} />
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-ink via-ink/70 to-ink" />

      <div className="container-x relative">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p id="testimonials-title" className="eyebrow text-gold-light">Kind Words</p>
          <span className="mt-6 block font-serif text-8xl leading-none text-gold/60" aria-hidden>“</span>
          <div className="min-h-[260px] sm:min-h-[220px]" aria-live="polite">
            <blockquote key={t.id} className="animate-fadeUp">
              <p className="font-serif text-2xl font-light italic leading-snug sm:text-4xl lg:text-[2.75rem]">{t.quote}</p>
              <footer className="mt-10">
                <p className="text-sm font-semibold uppercase tracking-[0.25em]">{t.name}</p>
                <p className="mt-2 text-xs text-ivory/50">{t.event}</p>
              </footer>
            </blockquote>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <button onClick={() => setI((i - 1 + n) % n)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold" aria-label="Previous testimonial">
              <ChevronLeft className="h-5 w-5" />
            </button>
            <div className="flex gap-2">
              {testimonials.map((x, k) => (
                <button key={x.id} onClick={() => setI(k)} aria-label={`Show testimonial ${k + 1} of ${n}`} aria-current={k === i} className="flex h-6 items-center">
                  <span className={`block h-px transition-all duration-500 ${k === i ? 'w-10 bg-gold' : 'w-4 bg-ivory/40'}`} />
                </button>
              ))}
            </div>
            <button onClick={() => setI((i + 1) % n)} className="flex h-11 w-11 items-center justify-center rounded-full border border-ivory/25 transition-colors hover:border-gold hover:text-gold" aria-label="Next testimonial">
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
          <DemoNote dark className="mt-10 justify-center">Sample testimonials with fictional names, for demonstration only.</DemoNote>
        </Reveal>
      </div>
    </section>
  );
}

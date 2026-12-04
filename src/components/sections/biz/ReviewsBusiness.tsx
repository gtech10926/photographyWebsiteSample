import { useCallback, useEffect, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Quote, Star } from 'lucide-react';
import { testimonials } from '@/data/content';
import { img } from '@/lib/images';
import { Reveal } from '@/components/ui/Reveal';
import { DemoNote } from '@/components/ui/DemoNote';

/** Business Pro: reviews as a 3D deck. The top card flies away and goes to the back. */
export function ReviewsBusiness() {
  const n = testimonials.length;
  const [order, setOrder] = useState(() => testimonials.map((_, i) => i));
  const [leaving, setLeaving] = useState<number | null>(null);
  const [paused, setPaused] = useState(false);
  const deck = useRef<HTMLDivElement>(null);

  const next = useCallback(() => {
    if (leaving !== null) return;
    setLeaving(order[0]);
    window.setTimeout(() => {
      setOrder((o) => [...o.slice(1), o[0]]);
      setLeaving(null);
    }, 550);
  }, [leaving, order]);
  const prev = () => leaving === null && setOrder((o) => [o[o.length - 1], ...o.slice(0, -1)]);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(next, 6000);
    return () => clearInterval(t);
  }, [paused, next]);

  const tilt = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    if (deck.current) deck.current.style.transform = `rotateY(${x * 16}deg) rotateX(${-y * 12}deg)`;
  };
  const untilt = () => {
    if (deck.current) deck.current.style.transform = '';
    setPaused(false);
  };

  const current = testimonials[order[0]];

  return (
    <section id="testimonials" className="section-y relative overflow-hidden bg-[#08080a] text-ivory" aria-labelledby="reviews-title">
      <img src={img(current.image, 1600, { q: 50 })} alt="" aria-hidden className="absolute inset-0 h-full w-full scale-110 object-cover opacity-20 blur-2xl transition-all duration-1000" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#08080a] via-[#08080a]/60 to-[#08080a]" aria-hidden />

      <div className="container-x relative grid items-center gap-16 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <p className="eyebrow flex items-center gap-3 text-gold-light">
            <span className="h-px w-10 bg-current opacity-60" aria-hidden /> Kind Words
          </p>
          <h2 id="reviews-title" className="mt-5 font-serif text-5xl font-light leading-[1.02] sm:text-6xl">
            Loved by <em className="text-shimmer animate-shimmer">every</em> couple.
          </h2>
          <div className="mt-10 flex items-center gap-6">
            <p className="font-serif text-7xl font-light">4.9</p>
            <div>
              <p className="flex gap-1 text-gold" aria-label="Average rating 4.9 out of 5">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-current" />
                ))}
              </p>
              <p className="mt-2 text-sm text-ivory/55">Average from 250+ reviews · demo</p>
            </div>
          </div>
          <div className="mt-10 flex items-center gap-4">
            <button type="button" onClick={prev} aria-label="Previous review" className="grid h-12 w-12 place-items-center rounded-full border border-white/15 bg-white/5 backdrop-blur transition-colors hover:border-gold hover:text-gold">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={next} aria-label="Next review" className="grid h-12 w-12 place-items-center rounded-full bg-gold text-ink shadow-[0_10px_30px_-8px_rgb(var(--gold))] transition-transform hover:scale-105">
              <ArrowRight className="h-5 w-5" />
            </button>
            <span className="ml-2 text-xs tabular-nums text-ivory/45">
              {String(order[0] + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}
            </span>
          </div>
        </Reveal>

        <div className="[perspective:1600px] lg:col-span-7" onMouseMove={tilt} onMouseEnter={() => setPaused(true)} onMouseLeave={untilt}>
          <div ref={deck} className="relative mx-auto mt-16 h-[26rem] max-w-xl transition-transform duration-300 ease-out [transform-style:preserve-3d] sm:h-[24rem]" aria-live="polite">
            {order.map((ti, k) => {
              const t = testimonials[ti];
              const out = leaving === ti;
              const depth = Math.min(k, 3);
              return (
                <article
                  key={t.id}
                  aria-hidden={k !== 0}
                  className="absolute inset-0 flex flex-col overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-[#221d18] to-[#121116] p-8 shadow-[0_50px_100px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all duration-[550ms] ease-[cubic-bezier(.5,0,.2,1)] sm:p-10"
                  style={{
                    zIndex: n - k,
                    transform: out
                      ? 'translate3d(120%, -10%, 120px) rotateZ(18deg) rotateY(-30deg)'
                      : `translate3d(0, ${-depth * 38}px, ${-depth * 70}px) scale(${1 - depth * 0.05})`,
                    opacity: out ? 0 : k > 3 ? 0 : 1,
                    filter: k === 0 || out ? 'none' : `brightness(${1 - depth * 0.15})`,
                  }}
                >
                  <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-gold/20 blur-3xl" aria-hidden />
                  <Quote className="h-10 w-10 text-gold" aria-hidden />
                  <blockquote className="mt-5 flex-1 font-serif text-xl font-light italic leading-snug sm:text-2xl">“{t.quote}”</blockquote>
                  <footer className="mt-6 flex items-center gap-4">
                    <img src={img(t.image, 160)} alt="" className="h-14 w-14 rounded-full border-2 border-gold/60 object-cover" />
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em]">{t.name}</p>
                      <p className="mt-1 text-xs text-ivory/50">{t.event}</p>
                    </div>
                  </footer>
                </article>
              );
            })}
          </div>
        </div>
      </div>
      <div className="container-x relative">
        <DemoNote dark className="mt-14">Sample testimonials with fictional names, for demonstration only.</DemoNote>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { ArrowDown, ArrowRight, Star } from 'lucide-react';
import { hero } from '@/data/content';
import { portfolio } from '@/data/portfolio';
import { img } from '@/lib/images';
import { LinkButton } from '@/components/ui/Button';

const photo = (id: string) => portfolio.find((p) => p.id === id)!;

/**
 * Polaroids scattered around the headline. `depth` sets how far each one moves with the mouse,
 * so near ones move more than far ones. Positions are % of the hero; `mobile` ones also show on phones.
 */
const cards = [
  { p: photo('p2'), pos: '-left-[4%] top-[9%] w-[30vw] sm:left-[3%] sm:top-[16%] sm:w-[15vw]', rot: -9, depth: 0.7, delay: 300, mobile: true },
  { p: photo('p13'), pos: 'left-[9%] bottom-[7%] w-[12vw]', rot: 7, depth: 1.2, delay: 450 },
  { p: photo('p6'), pos: '-right-[4%] top-[8%] w-[28vw] sm:right-[4%] sm:top-[13%] sm:w-[14vw]', rot: 8, depth: 0.8, delay: 380, mobile: true },
  { p: photo('p7'), pos: 'right-[7%] bottom-[7%] w-[14vw]', rot: -6, depth: 0.5, delay: 520 },
];

const petals = Array.from({ length: 16 }, (_, i) => ({
  left: (i * 37) % 100,
  size: 8 + ((i * 7) % 10),
  duration: 11 + ((i * 5) % 9),
  delay: -((i * 13) % 18),
}));

/** A heading line that slides up from behind a mask. */
function Line({ children, delay }: { children: ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.1em]">
      <span className="block animate-maskUp" style={{ animationDelay: `${delay}ms` }}>
        {children}
      </span>
    </span>
  );
}

export function HeroProfessional() {
  const ref = useRef<HTMLElement>(null);

  // Mouse parallax: write the pointer position (-1…1) into CSS variables, once per frame.
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches) return;
    let frame = 0;
    let x = 0;
    let y = 0;
    const onMove = (e: MouseEvent) => {
      x = (e.clientX / window.innerWidth) * 2 - 1;
      y = (e.clientY / window.innerHeight) * 2 - 1;
      if (!frame)
        frame = requestAnimationFrame(() => {
          frame = 0;
          el.style.setProperty('--mx', x.toFixed(3));
          el.style.setProperty('--my', y.toFixed(3));
        });
    };
    window.addEventListener('mousemove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return (
    <section
      ref={ref}
      id="home"
      className="grain relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-[#150f0e] text-ivory"
      aria-label="Introduction"
    >
      {/* Glows + giant outlined word */}
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute left-1/2 top-1/2 h-[46rem] w-[46rem] -translate-x-1/2 -translate-y-1/2 animate-aurora rounded-full bg-gold/20 blur-[140px]" />
        <div className="absolute -bottom-40 -left-40 h-[30rem] w-[30rem] animate-aurora rounded-full bg-[#7a3b4a]/40 blur-[120px] [animation-delay:-8s]" />
        <p
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 select-none whitespace-nowrap font-serif text-[38vw] font-light italic leading-none text-transparent opacity-[0.07] [-webkit-text-stroke:1px_rgb(var(--gold-light))]"
          style={{ transform: 'translate(calc(-50% + var(--mx, 0) * -20px), calc(-50% + var(--my, 0) * -20px))' }}
        >
          Love
        </p>
      </div>

      {/* Falling petals */}
      <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden>
        {petals.map((pt, i) => (
          <span
            key={i}
            className="absolute top-0 block animate-petal rounded-[100%_0] bg-gradient-to-br from-gold-light to-gold/60 opacity-0"
            style={{ left: `${pt.left}%`, width: pt.size, height: pt.size, animationDuration: `${pt.duration}s`, animationDelay: `${pt.delay}s` }}
          />
        ))}
      </div>

      {/* Polaroid collage with mouse parallax */}
      <div className="pointer-events-none absolute inset-0 z-0" aria-hidden>
        {cards.map(({ p, pos, rot, depth, delay, mobile }, i) => (
          <div
            key={p.id}
            className={`absolute ${pos} ${mobile ? '' : 'hidden lg:block'} transition-transform duration-[900ms] ease-out`}
            style={{ transform: `translate(calc(var(--mx, 0) * ${depth * 36}px), calc(var(--my, 0) * ${depth * 28}px))` }}
          >
            <div className="animate-popIn" style={{ animationDelay: `${delay}ms` }}>
              <div className="animate-float" style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${6 + (i % 3)}s` }}>
                <figure
                  className="bg-[#fbf7f2] p-[5%] pb-[16%] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.75)] opacity-40 sm:opacity-60 lg:opacity-100"
                  style={{ transform: `rotate(${rot}deg)` }}
                >
                  <img src={img(p.image, 500)} alt="" className="aspect-[4/5] w-full object-cover" loading="eager" />
                  <figcaption className="mt-[6%] truncate text-center font-serif text-[clamp(10px,1vw,16px)] italic text-ink/70">{p.title}</figcaption>
                </figure>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Centre copy */}
      <div className="container-x relative z-10 py-32 text-center">
        <p className="eyebrow mx-auto mb-8 flex w-max animate-fadeUp items-center gap-3 rounded-full border border-gold/30 bg-[#150f0e]/60 px-4 py-2 text-gold-light backdrop-blur [animation-delay:200ms]">
          <span className="flex text-gold" aria-hidden>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-3 w-3 fill-current" />
            ))}
          </span>
          Loved by 250+ couples
        </p>
        <h1 className="mx-auto max-w-4xl font-serif text-[3.4rem] font-light leading-[0.92] tracking-tight drop-shadow-[0_4px_30px_rgba(0,0,0,0.6)] sm:text-8xl xl:text-[8.5rem]">
          <Line delay={350}>Love stories,</Line>
          <Line delay={500}>
            <em className="bg-gradient-to-r from-gold-light via-[#ffe3d8] to-gold-light bg-[length:200%_auto] bg-clip-text text-transparent animate-shimmer">beautifully</em>
          </Line>
          <Line delay={650}>remembered.</Line>
        </h1>
        <p className="mx-auto mt-8 max-w-md animate-fadeUp text-base leading-relaxed text-ivory/75 [animation-delay:900ms] sm:text-lg">{hero.text}</p>
        <div className="mt-10 flex animate-fadeUp flex-wrap items-center justify-center gap-4 [animation-delay:1050ms]">
          <LinkButton href="#portfolio" variant="gold" size="lg" className="rounded-full shadow-[0_15px_40px_-12px_rgb(var(--gold))] hover:-translate-y-0.5">
            View Portfolio <ArrowRight className="h-4 w-4" />
          </LinkButton>
          <LinkButton href="#availability" variant="outline-light" size="lg" className="rounded-full backdrop-blur hover:-translate-y-0.5">
            Enquire for a Date
          </LinkButton>
        </div>
      </div>

      <a href="#about" className="absolute bottom-7 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-ivory/60 transition-colors hover:text-ivory md:flex" aria-label="Scroll to About section">
        <span className="text-[9px] font-semibold uppercase tracking-[0.4em]">Scroll</span>
        <span className="grid h-10 w-6 place-items-start justify-center rounded-full border border-ivory/30 pt-2">
          <ArrowDown className="h-3 w-3 animate-bounce" />
        </span>
      </a>
    </section>
  );
}

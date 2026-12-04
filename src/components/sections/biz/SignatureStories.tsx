import { useEffect, useRef, useState } from 'react';
import { portfolio } from '@/data/portfolio';
import { img } from '@/lib/images';

const stories = ['p1', 'p21', 'p13', 'p10', 'p8', 'p28'].map((id) => portfolio.find((p) => p.id === id)!);

/**
 * Business Pro: as you scroll down, the page pins and the stories glide sideways.
 * Each photo also drifts inside its frame for a parallax feel.
 */
export function SignatureStories() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const t = track.current;
      if (!t) return;
      setHeight(t.scrollWidth - window.innerWidth + window.innerHeight);
    };
    const update = () => {
      frame = 0;
      const w = wrap.current;
      const t = track.current;
      if (!w || !t) return;
      const total = w.offsetHeight - window.innerHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -w.getBoundingClientRect().top / total)) : 0;
      const dist = t.scrollWidth - window.innerWidth;
      t.style.transform = `translate3d(${-p * dist}px,0,0)`;
      t.style.setProperty('--p', String(p));
      if (bar.current) bar.current.style.transform = `scaleX(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onResize = () => {
      measure();
      onScroll();
    };
    measure();
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section ref={wrap} className="relative bg-[#08080a] text-ivory" style={{ height: height ?? undefined }} aria-labelledby="stories-title">
      <div className="sticky top-0 flex h-[100svh] items-center overflow-hidden">
        <div className="pointer-events-none absolute -left-40 top-1/4 h-[30rem] w-[30rem] rounded-full bg-gold/15 blur-[140px]" aria-hidden />
        <div ref={track} className="flex items-center gap-6 pl-5 pr-[10vw] will-change-transform sm:gap-10 sm:pl-8 lg:pl-14">
          <div className="w-[78vw] shrink-0 sm:w-[46vw] lg:w-[34vw]">
            <p className="eyebrow flex items-center gap-3 text-gold-light">
              <span className="h-px w-10 bg-current opacity-60" aria-hidden />
              Signature Stories
            </p>
            <h2 id="stories-title" className="mt-5 font-serif text-5xl font-light leading-[1.02] sm:text-6xl lg:text-7xl">
              Scroll through <em className="text-shimmer animate-shimmer">our finest</em> days.
            </h2>
            <p className="mt-6 max-w-sm text-ivory/55">Six celebrations that define our style — keep scrolling to move through them.</p>
            <span className="mt-10 flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-ivory/40" aria-hidden>
              Scroll <span className="block h-px w-16 bg-gradient-to-r from-gold to-transparent" />
            </span>
          </div>

          {stories.map((s, i) => (
            <article key={s.id} className={`group relative h-[62vh] shrink-0 overflow-hidden rounded-[2rem] border border-white/10 ${i % 2 ? 'w-[70vw] sm:w-[34vw] lg:w-[26vw]' : 'w-[82vw] sm:w-[52vw] lg:w-[40vw]'} ${i % 2 ? 'mt-[10vh]' : '-mt-[6vh]'}`}>
              <img
                src={img(s.image, 1400)}
                alt={`${s.title} — ${s.caption}`}
                loading="lazy"
                className="absolute inset-y-0 left-[-12%] h-full w-[124%] max-w-none object-cover transition-[filter] duration-700 group-hover:brightness-110"
                style={{ transform: `translateX(calc((var(--p, 0) - ${(i + 1) / (stories.length + 1)}) * -18%))` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
              <span className="absolute right-6 top-4 font-serif text-7xl font-light text-white/15 sm:text-8xl">0{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">{s.location ?? s.category.replace('-', ' ')}</p>
                <h3 className="mt-2 font-serif text-3xl font-light sm:text-4xl">{s.title}</h3>
                <p className="mt-2 max-w-xs text-sm text-ivory/60">{s.caption}</p>
              </div>
            </article>
          ))}
        </div>

        <div className="absolute inset-x-5 bottom-8 h-px bg-white/10 sm:inset-x-8 lg:inset-x-14" aria-hidden>
          <span ref={bar} className="block h-full origin-left scale-x-0 bg-gold" />
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from 'react';
import { portfolio } from '@/data/portfolio';
import { stats } from '@/data/content';
import { img } from '@/lib/images';
import { Reveal } from '@/components/ui/Reveal';

const cols = Array.from({ length: 6 }, (_, c) => portfolio.filter((_, i) => i % 6 === c).slice(0, 4));

/**
 * Business Pro: a huge wall of moving photos laid back in 3D space.
 * Scrolling tips the wall up towards you; stats float on top in glass.
 */
export function PhotoWall3D() {
  const section = useRef<HTMLElement>(null);
  const plane = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const s = section.current;
      const p = plane.current;
      if (!s || !p) return;
      const r = s.getBoundingClientRect();
      // 0 when the section enters from below, 1 when it leaves at the top
      const t = Math.min(1, Math.max(0, (window.innerHeight - r.top) / (window.innerHeight + r.height)));
      p.style.transform = `rotateX(${62 - t * 30}deg) rotateZ(${-28 + t * 14}deg) scale(${1.25 + t * 0.2})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  return (
    <section ref={section} className="relative flex min-h-[110vh] items-center overflow-hidden bg-[#08080a] text-ivory" aria-labelledby="wall-title">
      {/* the 3D wall */}
      <div className="absolute inset-0 [perspective:1100px]" aria-hidden>
        <div ref={plane} className="absolute left-1/2 top-1/2 -ml-[60rem] -mt-[45rem] grid h-[90rem] w-[120rem] grid-cols-6 gap-6 will-change-transform [transform-style:preserve-3d]">
          {cols.map((col, c) => (
            <div key={c} className="overflow-hidden">
              <div
                className={`flex animate-marqueeY flex-col gap-6 ${c % 2 ? '[animation-direction:reverse]' : ''}`}
                style={{ ['--marquee-speed' as string]: `${40 + c * 6}s` }}
              >
                {[...col, ...col].map((p, i) => (
                  <img key={i} src={img(p.image, 500)} alt="" loading="lazy" className="aspect-[3/4] w-full rounded-3xl object-cover shadow-2xl" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(8,8,10,0.55)_0%,rgba(8,8,10,0.85)_55%,#08080a_85%)]" aria-hidden />

      <div className="container-x relative z-10 py-28 text-center">
        <Reveal variant="zoom">
          <p className="eyebrow text-gold-light">By the numbers</p>
          <h2 id="wall-title" className="mx-auto mt-5 max-w-4xl font-serif text-5xl font-light leading-[1.02] sm:text-6xl lg:text-8xl">
            Every celebration, <em className="text-shimmer animate-shimmer">in every dimension.</em>
          </h2>
        </Reveal>
        <div className="mx-auto mt-14 grid max-w-5xl grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} variant="zoom" delay={i * 120}>
              <div className="group rounded-3xl border border-white/10 bg-white/[0.06] p-6 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-transform duration-500 [transform:perspective(800px)_rotateX(12deg)] hover:[transform:perspective(800px)_rotateX(0deg)_translateY(-6px)]">
                <p className="font-serif text-5xl font-light sm:text-6xl">
                  {s.value}
                  <span className="text-gold">{s.suffix}</span>
                </p>
                <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.25em] text-ivory/55">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-8 text-[11px] text-ivory/35">Demonstration figures.</p>
      </div>
    </section>
  );
}

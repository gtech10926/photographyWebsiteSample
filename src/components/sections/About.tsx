import { useEffect, useRef, useState } from 'react';
import { about, stats } from '@/data/content';
import { site } from '@/config/site';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';

function CountUp({ to, suffix }: { to: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const dur = 1600;
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / dur);
        setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return (
    <span ref={ref} aria-label={`${to}${suffix}`}>
      {n}
      {suffix}
    </span>
  );
}

export function About() {
  const p = site.photographer;
  return (
    <section id="about" className="section-y relative overflow-hidden bg-ivory" aria-labelledby="about-title">
      <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-10">
        {/* Images */}
        <div className="relative lg:col-span-5">
          <Reveal className="relative aspect-[4/5] overflow-hidden bg-beige">
            <Img src={about.portrait} width={1000} sizes="(min-width:1024px) 40vw, 100vw" alt={`Demo portrait representing photographer ${p.name}`} className="h-full w-full object-cover" />
          </Reveal>
          <Reveal delay={200} className="absolute -bottom-10 -right-2 hidden w-[42%] border-[10px] border-ivory bg-beige shadow-2xl shadow-ink/10 sm:block lg:-right-16">
            <div className="aspect-[3/4] overflow-hidden">
              <Img src={about.detail} width={500} sizes="20vw" alt="Bridal mehndi detail" className="h-full w-full object-cover" />
            </div>
          </Reveal>
          <p className="absolute -left-2 top-10 hidden origin-top-left -rotate-90 -translate-x-full text-[10px] font-semibold uppercase tracking-[0.4em] text-ink-muted lg:block">
            Est. {site.brand.foundedYear} · {p.location}
          </p>
        </div>

        {/* Copy */}
        <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
          <Reveal>
            <p className="eyebrow mb-5 flex items-center gap-4 text-gold-dark">
              <span className="h-px w-10 bg-current opacity-60" aria-hidden />
              About the Photographer
            </p>
            <h2 id="about-title" className="font-serif text-[2.6rem] font-light leading-[1.05] sm:text-5xl lg:text-6xl">
              Stories told with <em className="text-gold-dark">light</em>, patience and heart.
            </h2>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-8 font-serif text-xl leading-relaxed text-ink/85 sm:text-2xl">“{about.body}”</p>
            <p className="mt-6 leading-relaxed text-ink-muted">{about.secondary}</p>
          </Reveal>

          <Reveal delay={200}>
            <dl className="mt-10 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-ink/10 py-7 text-sm sm:grid-cols-4">
              {[
                ['Photographer', p.name],
                ['Experience', p.experience],
                ['Based in', p.location],
                ['Speciality', 'Weddings & Portraits'],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">{k}</dt>
                  <dd className="mt-1.5 font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={260} className="mt-8 flex flex-wrap items-center gap-8">
            <span className="font-serif text-4xl italic text-gold-dark" aria-hidden>
              {about.signature}
            </span>
            <LinkButton href="#contact" variant="outline" size="sm">
              Say Hello
            </LinkButton>
          </Reveal>
        </div>
      </div>

      {/* Stats */}
      <div className="container-x mt-24 lg:mt-32">
        <div className="grid grid-cols-2 border-t border-ink/10 lg:grid-cols-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 100} className={`border-b border-ink/10 px-2 py-10 sm:px-6 lg:border-b-0 ${i % 2 === 0 ? 'border-r' : ''} lg:border-r ${i === 3 ? 'lg:border-r-0' : ''}`}>
              <p className="font-serif text-5xl font-light text-ink sm:text-6xl lg:text-7xl">
                <CountUp to={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-ink-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
        <DemoNote className="mt-5">Statistics shown are demonstration figures for this concept website.</DemoNote>
      </div>
    </section>
  );
}

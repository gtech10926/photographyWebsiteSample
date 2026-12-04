import { useEffect, useRef } from 'react';
import { ArrowUpRight, Quote, Star } from 'lucide-react';
import { testimonials } from '@/data/content';
import { portfolio } from '@/data/portfolio';
import { img } from '@/lib/images';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { DemoNote } from '@/components/ui/DemoNote';

/** Two extra photos per story for the small collage on each card. */
const extras = [
  ['p3', 'p16'],
  ['p26', 'p21'],
  ['p28', 'p11'],
  ['p4', 'p24'],
].map((ids) => ids.map((id) => portfolio.find((p) => p.id === id)!));

const tones = ['bg-[#2a1a18]', 'bg-[#3b211d]', 'bg-[#4a2a24]', 'bg-[#5a332b]'];

/**
 * Professional: client stories (the reviews) as big cards that pin and stack as you scroll.
 * Each covered card shrinks and dims a little, like a deck being dealt on top of it.
 */
export function StoryStack() {
  const list = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const cards = Array.from(ol.querySelectorAll<HTMLElement>('[data-card]'));
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        let covered = 0;
        if (next) {
          const gap = next.getBoundingClientRect().top - card.getBoundingClientRect().top;
          covered = Math.min(1, Math.max(0, 1 - gap / (window.innerHeight * 0.75)));
        }
        card.style.transform = `scale(${1 - covered * 0.07})`;
        card.style.filter = `brightness(${1 - covered * 0.35})`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <section id="testimonials" className="section-y relative bg-ivory" aria-labelledby="love-title">
      <div className="container-x">
        <SectionHeading
          id="love-title"
          align="center"
          eyebrow="Love Stories"
          title={
            <>
              Real couples, <em className="text-gold-dark">real</em> words.
            </>
          }
          intro="A few of the celebrations we’ve been trusted with — and what our couples said afterwards."
        />

        <ol ref={list} className="mx-auto mt-16 max-w-6xl">
          {testimonials.map((t, i) => (
            <li key={t.id} className="sticky mb-10 last:mb-0" style={{ top: `${96 + i * 22}px` }}>
              <article
                data-card
                className={`grid origin-top overflow-hidden rounded-[2rem] text-ivory shadow-[0_40px_80px_-30px_rgba(60,20,15,0.6)] will-change-transform md:grid-cols-2 ${tones[i % tones.length]}`}
              >
                <div className="relative h-72 overflow-hidden sm:h-96 md:h-[34rem]">
                  <img src={img(t.image, 1100)} alt={`${t.name} — ${t.event}`} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.6s] hover:scale-105" />
                  <span className="absolute left-5 top-5 rounded-full bg-[#150f0e]/60 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.25em] text-gold-light backdrop-blur">
                    Story 0{i + 1}
                  </span>
                </div>
                <div className="relative flex flex-col justify-between gap-8 p-7 sm:p-10 lg:p-14">
                  <Quote className="absolute right-8 top-8 h-20 w-20 text-gold/15" aria-hidden />
                  <div>
                    <p className="flex gap-1 text-gold" aria-label="5 star review">
                      {Array.from({ length: 5 }).map((_, k) => (
                        <Star key={k} className="h-4 w-4 fill-current" />
                      ))}
                    </p>
                    <blockquote className="mt-6 font-serif text-2xl font-light italic leading-snug sm:text-3xl lg:text-[2.1rem]">“{t.quote}”</blockquote>
                  </div>
                  <div className="flex items-end justify-between gap-6">
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.25em]">{t.name}</p>
                      <p className="mt-1.5 text-xs text-ivory/55">{t.event}</p>
                      <a href="#portfolio" className="mt-5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-light transition-colors hover:text-ivory">
                        See the gallery <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </div>
                    <div className="hidden shrink-0 sm:flex" aria-hidden>
                      {extras[i % extras.length].map((p, k) => (
                        <img
                          key={p.id}
                          src={img(p.image, 240)}
                          alt=""
                          loading="lazy"
                          className={`h-28 w-[5.5rem] rounded-xl border-4 border-[#fbf7f2] object-cover shadow-xl ${k === 0 ? '-rotate-6' : '-ml-6 translate-y-3 rotate-6'}`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
        <DemoNote className="mt-12 justify-center">Sample testimonials with fictional names, for demonstration only.</DemoNote>
      </div>
    </section>
  );
}

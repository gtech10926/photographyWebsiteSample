import { useMemo, useState } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { Expand } from 'lucide-react';
import { portfolio, portfolioCategories } from '@/data/portfolio';
import type { PortfolioCategory } from '@/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Img } from '@/components/ui/Img';
import { Button } from '@/components/ui/Button';
import { Lightbox } from '@/components/portfolio/Lightbox';
import { Reveal } from '@/components/ui/Reveal';
import { usePlan } from '@/hooks/PlanContext';

const aspect = { tall: 'aspect-[3/4]', wide: 'aspect-[4/3]', square: 'aspect-square' } as const;
const PAGE = 12;

export function Portfolio() {
  return usePlan().has('advancedPortfolio') ? <AdvancedPortfolio /> : <SimplePortfolio />;
}

/** Starter package: a clean fixed grid — no filters, load-more or lightbox. */
function SimplePortfolio() {
  const items = portfolio.slice(0, 9);
  return (
    <section id="portfolio" className="section-y bg-ivory-deep" aria-labelledby="portfolio-title">
      <div className="container-x">
        <SectionHeading id="portfolio-title" eyebrow="Selected Portfolio" title={<>Moments, <em className="text-gold-dark">beautifully</em> kept.</>} intro="A selection of weddings, love stories, portraits and celebrations." />
        <div className="mt-12 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 lg:gap-6">
          {items.map((item) => (
            <figure key={item.id} className="aspect-square overflow-hidden bg-beige">
              <Img src={item.image} width={700} sizes="(min-width:1024px) 33vw, 50vw" alt={`${item.title} — ${item.caption}`} className="h-full w-full object-cover" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Moves a soft light under the cursor (Business Pro cards). */
const spotlight = (e: ReactMouseEvent<HTMLElement>) => {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--x', `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty('--y', `${e.clientY - r.top}px`);
};

/** Professional & Business Pro. Same features, different look: Professional wipes photos in on a warm
 *  background; Business Pro is dark, with zoom-and-focus reveals and a cursor spotlight. */
function AdvancedPortfolio() {
  const dark = usePlan().plan.id === 'business';
  const [filter, setFilter] = useState<'all' | PortfolioCategory>('all');
  const [visible, setVisible] = useState(PAGE);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = useMemo(() => (filter === 'all' ? portfolio : portfolio.filter((p) => p.category === filter)), [filter]);
  const shown = filtered.slice(0, visible);
  const counts = useMemo(() => {
    const m: Record<string, number> = { all: portfolio.length };
    portfolio.forEach((p) => (m[p.category] = (m[p.category] ?? 0) + 1));
    return m;
  }, []);

  const label = (c: string) => portfolioCategories.find((x) => x.id === c)?.label ?? c;

  return (
    <section id="portfolio" className={`section-y relative overflow-hidden ${dark ? 'bg-[#0c0b0d] text-ivory' : 'bg-ivory-deep'}`} aria-labelledby="portfolio-title">
      {dark && <div className="pointer-events-none absolute right-0 top-0 h-[30rem] w-[30rem] rounded-full bg-gold/10 blur-[140px]" aria-hidden />}
      <div className="container-x relative">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="portfolio-title" dark={dark} eyebrow="Selected Portfolio" title={<>Moments, <em className={dark ? 'text-shimmer animate-shimmer' : 'text-gold-dark'}>beautifully</em> kept.</>} intro="A curated selection of weddings, love stories, portraits and celebrations — each one photographed with an editor’s eye and a storyteller’s heart." />
        </div>

        {/* Filters */}
        <div className="no-scrollbar -mx-5 mt-12 overflow-x-auto px-5 sm:mx-0 sm:px-0" role="toolbar" aria-label="Filter portfolio by category">
          <div className="flex w-max gap-2 sm:w-auto sm:flex-wrap">
            {portfolioCategories.map((c) => {
              const active = filter === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setFilter(c.id);
                    setVisible(PAGE);
                  }}
                  aria-pressed={active}
                  className={`rounded-full border px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition-all duration-300 ${
                    dark
                      ? active
                        ? 'border-gold bg-gold text-ink shadow-[0_0_30px_-6px_rgb(var(--gold))]'
                        : 'border-white/15 bg-white/[0.03] text-ivory/65 hover:border-white/40 hover:text-ivory'
                      : active
                        ? 'border-gold-dark bg-gold-dark text-ivory'
                        : 'border-ink/15 text-ink/70 hover:border-gold hover:text-gold-dark'
                  }`}
                >
                  {c.label}
                  <sup className={`ml-1.5 text-[9px] ${active ? (dark ? 'text-ink/60' : 'text-ivory/70') : dark ? 'text-ivory/35' : 'text-ink/40'}`}>{counts[c.id] ?? 0}</sup>
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry grid */}
        <div key={filter} className="mt-10 animate-fadeIn columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6" aria-live="polite">
          {shown.map((item, i) => (
            <figure key={item.id} className="group mb-4 break-inside-avoid lg:mb-6">
              <Reveal variant={dark ? 'zoom' : 'wipe'} delay={(i % 3) * 120} className={`overflow-hidden ${dark ? 'rounded-[1.5rem]' : 'rounded-2xl'}`}>
                <button
                  onClick={() => setLightbox(i)}
                  onMouseMove={dark ? spotlight : undefined}
                  className={`relative block w-full overflow-hidden ${dark ? 'bg-ink-soft' : 'bg-beige'} ${aspect[item.layout]}`}
                  aria-label={`Open ${item.title} in lightbox`}
                >
                  <Img src={item.image} width={900} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" alt={`${item.title} — ${item.caption}`} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                  {dark && (
                    <span
                      className="pointer-events-none absolute inset-0 opacity-0 mix-blend-soft-light transition-opacity duration-500 group-hover:opacity-100"
                      style={{ background: 'radial-gradient(420px circle at var(--x, 50%) var(--y, 50%), rgba(255,255,255,0.55), transparent 45%)' }}
                      aria-hidden
                    />
                  )}
                  <span className={`absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 ${dark ? 'bg-gradient-to-t from-black/85 via-black/10 to-transparent' : 'bg-gradient-to-t from-[#3a1d17]/80 via-ink/10 to-transparent'}`} aria-hidden />
                  <span className={`absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 ${dark ? 'border border-white/20 bg-white/10 text-ivory backdrop-blur-md' : 'bg-ivory/90 text-ink'}`} aria-hidden>
                    <Expand className="h-4 w-4" />
                  </span>
                  <span className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-left text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-6" aria-hidden>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">{label(item.category)}</span>
                    <span className="mt-1.5 block font-serif text-2xl font-light">{item.title}</span>
                  </span>
                </button>
              </Reveal>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 lg:hidden">
                <span className="font-serif text-lg">{item.title}</span>
                <span className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${dark ? 'text-gold-light' : 'text-gold-dark'}`}>{label(item.category)}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {filtered.length > visible && (
          <div className="mt-12 text-center">
            <Button variant={dark ? 'outline-light' : 'outline'} className="rounded-full" onClick={() => setVisible((v) => v + PAGE)}>
              Load More Work ({filtered.length - visible})
            </Button>
          </div>
        )}
      </div>

      <Lightbox items={filtered} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </section>
  );
}

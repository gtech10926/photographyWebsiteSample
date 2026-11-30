import { useMemo, useState } from 'react';
import { Expand } from 'lucide-react';
import { portfolio, portfolioCategories } from '@/data/portfolio';
import type { PortfolioCategory } from '@/types';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Img } from '@/components/ui/Img';
import { Button } from '@/components/ui/Button';
import { Lightbox } from '@/components/portfolio/Lightbox';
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
        <p className="mt-10 text-center text-xs text-ink-muted/80">Demo photography courtesy of Unsplash photographers — to be replaced with the client’s own work.</p>
      </div>
    </section>
  );
}

function AdvancedPortfolio() {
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
    <section id="portfolio" className="section-y bg-ivory-deep" aria-labelledby="portfolio-title">
      <div className="container-x">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="portfolio-title" eyebrow="Selected Portfolio" title={<>Moments, <em className="text-gold-dark">beautifully</em> kept.</>} intro="A curated selection of weddings, love stories, portraits and celebrations — each one photographed with an editor’s eye and a storyteller’s heart." />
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
                    active ? 'border-ink bg-ink text-ivory' : 'border-ink/15 text-ink/70 hover:border-ink/50 hover:text-ink'
                  }`}
                >
                  {c.label}
                  <sup className={`ml-1.5 text-[9px] ${active ? 'text-gold-light' : 'text-ink/40'}`}>{counts[c.id] ?? 0}</sup>
                </button>
              );
            })}
          </div>
        </div>

        {/* Masonry grid */}
        <div key={filter} className="mt-10 animate-fadeIn columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-6" aria-live="polite">
          {shown.map((item, i) => (
            <figure key={item.id} className="group mb-4 break-inside-avoid lg:mb-6">
              <button
                onClick={() => setLightbox(i)}
                className={`relative block w-full overflow-hidden bg-beige ${aspect[item.layout]}`}
                aria-label={`Open ${item.title} in lightbox`}
              >
                <Img src={item.image} width={900} sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" alt={`${item.title} — ${item.caption}`} className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]" />
                <span className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" aria-hidden />
                <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-ivory/90 text-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden>
                  <Expand className="h-4 w-4" />
                </span>
                <span className="absolute inset-x-0 bottom-0 translate-y-4 p-5 text-left text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100 sm:p-6" aria-hidden>
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.3em] text-gold-light">{label(item.category)}</span>
                  <span className="mt-1.5 block font-serif text-2xl font-light">{item.title}</span>
                </span>
              </button>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4 lg:hidden">
                <span className="font-serif text-lg">{item.title}</span>
                <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark">{label(item.category)}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        {filtered.length > visible && (
          <div className="mt-12 text-center">
            <Button variant="outline" onClick={() => setVisible((v) => v + PAGE)}>
              Load More Work ({filtered.length - visible})
            </Button>
          </div>
        )}
        <p className="mt-10 text-center text-xs text-ink-muted/80">Demo photography courtesy of Unsplash photographers — to be replaced with the client’s own work.</p>
      </div>

      <Lightbox items={filtered} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
    </section>
  );
}

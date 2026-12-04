import { portfolio } from '@/data/portfolio';
import { img } from '@/lib/images';

const row = portfolio.slice(0, 10);
const words = ['Weddings', 'Pre-Weddings', 'Engagements', 'Portraits', 'Events', 'Films'];

/** Professional: an endlessly scrolling photo ribbon with a tilted word band across it. */
export function PhotoRibbon() {
  return (
    <section className="relative overflow-hidden bg-ivory py-16 sm:py-24" aria-label="Recent work">
      <div className="marquee-hover flex w-max animate-marqueeX gap-4 sm:gap-5" style={{ ['--marquee-speed' as string]: '60s' }}>
        {[...row, ...row].map((p, i) => (
          <figure key={i} className={`group relative h-56 shrink-0 overflow-hidden rounded-[1.5rem] bg-beige sm:h-80 ${i % 3 === 1 ? 'w-44 sm:w-64' : 'w-64 sm:w-[26rem]'}`}>
            <img
              src={img(p.image, 700)}
              alt={i < row.length ? p.title : ''}
              aria-hidden={i >= row.length}
              loading="lazy"
              className="h-full w-full object-cover grayscale-[35%] transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0"
            />
            <figcaption className="absolute inset-x-0 bottom-0 translate-y-2 bg-gradient-to-t from-ink/80 to-transparent p-4 font-serif text-lg italic text-ivory opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              {p.title}
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Tilted word band */}
      <div className="relative z-10 -mx-4 mt-[-2.5rem] rotate-[-2.5deg] bg-gold py-4 text-ink shadow-2xl shadow-gold/30 sm:mt-[-3.5rem] sm:py-5">
        <div className="flex w-max animate-marqueeX [animation-direction:reverse]" style={{ ['--marquee-speed' as string]: '30s' }} aria-hidden>
          {[0, 1].map((k) => (
            <div key={k} className="flex shrink-0 items-center">
              {[...words, ...words].map((w, i) => (
                <span key={i} className="flex items-center gap-8 pr-8 font-serif text-3xl italic sm:text-5xl">
                  {w}
                  <span className="text-xl not-italic">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
        <p className="sr-only">{words.join(', ')}</p>
      </div>
    </section>
  );
}

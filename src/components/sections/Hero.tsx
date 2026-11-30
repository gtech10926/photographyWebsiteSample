import { useEffect, useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { hero } from '@/data/content';
import { site } from '@/config/site';
import { usePlan } from '@/hooks/PlanContext';
import { img } from '@/lib/images';
import { LinkButton } from '@/components/ui/Button';
import { InstagramIcon, YoutubeIcon } from '@/components/ui/SocialIcons';

export function Hero() {
  const [index, setIndex] = useState(0);
  const canBook = usePlan().has('booking') !== 'none';

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % hero.slides.length), 7000);
    return () => clearInterval(t);
  }, []);

  return (
    <section id="home" className="grain relative flex min-h-[100svh] items-end overflow-hidden bg-ink text-ivory" aria-label="Introduction">
      {/* Background slideshow */}
      <div className="absolute inset-0" aria-hidden>
        {hero.slides.map((s, i) => (
          <div key={s} className={`absolute inset-0 transition-opacity duration-[2000ms] ease-in-out ${i === index ? 'opacity-100' : 'opacity-0'}`}>
            <img
              src={img(s, 2000, { q: 75 })}
              srcSet={`${img(s, 900)} 900w, ${img(s, 1400)} 1400w, ${img(s, 2000, { q: 75 })} 2000w, ${img(s, 2600, { q: 72 })} 2600w`}
              sizes="100vw"
              alt=""
              loading={i === 0 ? 'eager' : 'lazy'}
              className={`h-full w-full object-cover object-[65%_center] ${i === index ? 'animate-kenburns' : ''}`}
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/35 to-ink/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink/70 via-ink/10 to-transparent" />
      </div>

      <div className="container-x relative z-10 pb-28 pt-40 sm:pb-32 lg:pb-36">
        <p className="eyebrow mb-7 flex animate-fadeUp items-center gap-4 text-gold-light [animation-delay:200ms]">
          <span className="h-px w-12 bg-gold-light/70" aria-hidden />
          {site.brand.name}
        </p>
        <h1 className="max-w-4xl animate-fadeUp font-serif text-[3.4rem] font-light leading-[0.95] tracking-tight [animation-delay:350ms] sm:text-7xl lg:text-[7.5rem]">
          Every Frame <br className="hidden sm:block" />
          <em className="font-light text-gold-light">Tells</em> a Story.
        </h1>
        <div className="mt-8 flex flex-col gap-10 lg:mt-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl animate-fadeUp [animation-delay:550ms]">
            <p className="text-base leading-relaxed text-ivory/80 sm:text-lg">{hero.text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:gap-4">
              <LinkButton href="#portfolio" variant="gold" size="lg">
                Explore Our Work <ArrowRight className="h-4 w-4" />
              </LinkButton>
              <LinkButton href={canBook ? '#availability' : '#contact'} variant="outline-light" size="lg">
                {canBook ? 'Book Your Date' : 'Enquire Now'}
              </LinkButton>
            </div>
          </div>
          <div className="hidden animate-fadeUp flex-col items-end gap-4 text-right [animation-delay:750ms] lg:flex">
            <p className="font-serif text-xl italic text-ivory/80">{site.brand.tagline}</p>
            <p className="eyebrow text-ivory/50">{hero.eyebrow}</p>
          </div>
        </div>
      </div>

      {/* Social rail */}
      <div className="absolute bottom-10 left-5 z-10 flex animate-fadeIn items-center gap-5 text-ivory/70 [animation-delay:1s] sm:left-8 lg:left-auto lg:right-14 lg:top-1/2 lg:bottom-auto lg:-translate-y-1/2 lg:flex-col">
        <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (demo link)" className="transition-colors hover:text-gold-light">
          <InstagramIcon className="h-[18px] w-[18px]" />
        </a>
        <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube (demo link)" className="transition-colors hover:text-gold-light">
          <YoutubeIcon className="h-5 w-5" />
        </a>
        <span className="hidden h-16 w-px bg-ivory/30 lg:block" aria-hidden />
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-11 right-5 z-10 flex gap-2 sm:right-8 lg:right-14" role="tablist" aria-label="Hero images">
        {hero.slides.map((s, i) => (
          <button
            key={s}
            role="tab"
            aria-selected={i === index}
            aria-label={`Show image ${i + 1}`}
            onClick={() => setIndex(i)}
            className="group flex h-6 items-center"
          >
            <span className={`block h-px transition-all duration-700 ${i === index ? 'w-10 bg-gold-light' : 'w-5 bg-ivory/40 group-hover:bg-ivory/80'}`} />
          </button>
        ))}
      </div>

      {/* Scroll indicator */}
      <a href="#about" className="absolute bottom-8 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-3 text-ivory/60 transition-colors hover:text-ivory md:flex" aria-label="Scroll to About section">
        <span className="text-[9px] font-semibold uppercase tracking-[0.4em]">Scroll</span>
        <span className="relative h-12 w-px overflow-hidden bg-ivory/20">
          <span className="absolute inset-x-0 top-0 h-1/2 animate-scrollLine bg-gold-light" />
        </span>
        <ArrowDown className="sr-only" />
      </a>
    </section>
  );
}

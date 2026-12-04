import type { MouseEvent } from 'react';
import { ArrowUpRight, Check, Sparkles } from 'lucide-react';
import { formatINR, services } from '@/data/services';
import { useBooking } from '@/hooks/BookingContext';
import { img } from '@/lib/images';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Button, LinkButton } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';

/** Tilts the card toward the pointer and moves its sheen highlight. */
function tilt(e: MouseEvent<HTMLElement>) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.transform = `perspective(1000px) rotateX(${(0.5 - y) * 10}deg) rotateY(${(x - 0.5) * 12}deg) translateY(-6px)`;
  el.style.setProperty('--sx', `${x * 100}%`);
  el.style.setProperty('--sy', `${y * 100}%`);
}
const untilt = (e: MouseEvent<HTMLElement>) => {
  e.currentTarget.style.transform = '';
};

/** Professional: photo cards that tilt in 3D and reveal what's included on hover. */
export function ServicesProfessional() {
  const { bookService } = useBooking();

  return (
    <section id="services" className="section-y relative overflow-hidden bg-[#f6ebe5]" aria-labelledby="services-title">
      <div className="pointer-events-none absolute -right-40 top-20 h-[32rem] w-[32rem] rounded-full bg-gold/25 blur-[130px]" aria-hidden />
      <div className="pointer-events-none absolute -left-40 bottom-0 h-[26rem] w-[26rem] rounded-full bg-gold-light/40 blur-[120px]" aria-hidden />

      <div className="container-x relative">
        <SectionHeading
          id="services-title"
          align="center"
          eyebrow="Services & Packages"
          title={
            <>
              Collections made <em className="text-gold-dark">for you</em>.
            </>
          }
          intro="Every collection includes a pre-shoot consultation and a private online gallery. Hover a card to see what’s included."
        />

        <div className="no-scrollbar -mx-5 mt-16 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-2 sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 lg:grid-cols-4 lg:gap-6">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 110} className="w-[80vw] shrink-0 snap-center sm:w-auto">
              <article
                onMouseMove={tilt}
                onMouseLeave={untilt}
                className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] bg-[#150f0e] text-ivory shadow-[0_30px_60px_-25px_rgba(90,40,30,0.55)] transition-transform duration-300 ease-out [transform-style:preserve-3d]"
              >
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img src={img(s.image, 800)} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#150f0e] via-[#150f0e]/30 to-transparent" />
                  {/* moving sheen */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    style={{ background: 'radial-gradient(500px circle at var(--sx,50%) var(--sy,50%), rgba(255,230,220,0.28), transparent 40%)' }}
                    aria-hidden
                  />

                  <span className="absolute left-4 top-4 rounded-full border border-white/15 bg-[#150f0e]/65 px-3 py-1.5 text-[11px] font-semibold backdrop-blur-md">
                    from <span className="font-serif text-base text-gold-light">{formatINR(s.priceFrom)}</span>
                  </span>
                  {s.featured && (
                    <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-gold px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-ink">
                      <Sparkles className="h-3 w-3" /> Most loved
                    </span>
                  )}

                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">0{i + 1}</p>
                    <h3 className="mt-1 font-serif text-3xl font-light leading-tight">{s.title.replace(' Photography', '')}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ivory/65 transition-all duration-500 group-hover:max-h-0 group-hover:opacity-0 lg:max-h-24">{s.summary}</p>
                    {/* features slide up on hover (always shown on touch screens) */}
                    <ul className="mt-3 space-y-1.5 text-sm text-ivory/85 lg:max-h-0 lg:translate-y-4 lg:overflow-hidden lg:opacity-0 lg:transition-all lg:duration-500 lg:group-hover:max-h-48 lg:group-hover:translate-y-0 lg:group-hover:opacity-100">
                      {s.features.map((f) => (
                        <li key={f} className="flex items-center gap-2.5">
                          <Check className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div className="mt-auto p-5 pt-1">
                  <Button
                    variant="gold"
                    size="sm"
                    className="w-full rounded-full"
                    onClick={() => bookService(s.eventType)}
                    aria-label={`Enquire about ${s.title}`}
                  >
                    Enquire <ArrowUpRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="relative mt-16 overflow-hidden rounded-[2rem] bg-gradient-to-br from-gold-dark via-gold to-gold-light p-8 text-ivory sm:p-12">
          <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 animate-spinSlow rounded-full border border-dashed border-white/30" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-serif text-3xl font-light sm:text-4xl">Planning something unique?</h3>
              <p className="mt-3 max-w-xl text-ivory/85">Destination weddings, multi-day celebrations, albums or drone coverage — we’ll design a collection around you.</p>
            </div>
            <LinkButton href="#contact" size="lg" className="rounded-full !bg-[#150f0e] hover:!bg-ink-soft">
              Request a Custom Quote
            </LinkButton>
          </div>
        </Reveal>
        <DemoNote className="mt-6">All prices shown are fictional demonstration prices.</DemoNote>
      </div>
    </section>
  );
}

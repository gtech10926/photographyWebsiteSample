import { useState } from 'react';
import { CalendarCheck, Check, RotateCw, Sparkles } from 'lucide-react';
import { formatINR, services } from '@/data/services';
import { useBooking } from '@/hooks/BookingContext';
import { img } from '@/lib/images';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Button, LinkButton } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';

/** Business Pro: 3D cards that flip over (hover, or tap on phones) to show what's included. */
export function ServicesBusiness() {
  const { bookService } = useBooking();
  const [flipped, setFlipped] = useState<string | null>(null);

  return (
    <section id="services" className="section-y relative overflow-hidden bg-[#0c0b0d] text-ivory" aria-labelledby="services-title">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:radial-gradient(ellipse_at_top,black_20%,transparent_70%)]" aria-hidden />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[30rem] w-[50rem] -translate-x-1/2 rounded-full bg-gold/15 blur-[140px]" aria-hidden />

      <div className="container-x relative">
        <SectionHeading
          id="services-title"
          dark
          align="center"
          eyebrow="Services & Packages"
          title={
            <>
              Signature <em className="text-shimmer animate-shimmer">collections</em>
            </>
          }
          intro="Hover — or tap — a card to turn it over and see everything that’s included. Book instantly from the live calendar."
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s, i) => {
            const isFlipped = flipped === s.id;
            return (
              <Reveal key={s.id} variant="zoom" delay={i * 120}>
                <div
                  className="group h-[30rem] [perspective:1400px]"
                  onMouseLeave={() => setFlipped((f) => (f === s.id ? null : f))}
                >
                  <div
                    className={`relative h-full w-full transition-transform duration-[900ms] ease-[cubic-bezier(.3,1.4,.5,1)] [transform-style:preserve-3d] lg:group-hover:[transform:rotateY(180deg)] ${
                      isFlipped ? '[transform:rotateY(180deg)]' : ''
                    }`}
                  >
                    {/* Front */}
                    <button
                      type="button"
                      onClick={() => setFlipped(isFlipped ? null : s.id)}
                      aria-label={`${s.title}: show what's included`}
                      className="absolute inset-0 overflow-hidden rounded-[1.75rem] border border-white/10 text-left shadow-[0_40px_80px_-30px_rgba(0,0,0,0.9)] [backface-visibility:hidden]"
                    >
                      <img src={img(s.image, 800)} alt="" loading="lazy" className="h-full w-full object-cover" />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                      {s.featured && (
                        <span className="absolute right-4 top-4 flex items-center gap-1 rounded-full bg-gold px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.2em] text-ink">
                          <Sparkles className="h-3 w-3" /> Most loved
                        </span>
                      )}
                      <span className="absolute inset-x-0 bottom-0 p-6">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">0{i + 1}</span>
                        <span className="mt-1 block font-serif text-3xl font-light">{s.title.replace(' Photography', '')}</span>
                        <span className="mt-4 flex items-end justify-between">
                          <span>
                            <span className="block text-[9px] uppercase tracking-[0.25em] text-ivory/50">Starting from</span>
                            <span className="font-serif text-2xl text-gold-light">{formatINR(s.priceFrom)}</span>
                          </span>
                          <span className="grid h-10 w-10 place-items-center rounded-full border border-white/20 bg-white/10 backdrop-blur">
                            <RotateCw className="h-4 w-4" />
                          </span>
                        </span>
                      </span>
                    </button>

                    {/* Back */}
                    <div className="absolute inset-0 flex flex-col overflow-hidden rounded-[1.75rem] border border-gold/30 bg-gradient-to-br from-[#1d1912] via-[#121014] to-[#0b1514] p-7 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-gold/25 blur-3xl" aria-hidden />
                      <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gold-light">What’s included</p>
                      <h3 className="mt-2 font-serif text-3xl font-light">{s.title.replace(' Photography', '')}</h3>
                      <p className="mt-3 text-sm leading-relaxed text-ivory/60">{s.summary}</p>
                      <ul className="mt-5 space-y-2.5 text-sm">
                        {s.features.map((f) => (
                          <li key={f} className="flex items-center gap-3">
                            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-gold/15 text-gold">
                              <Check className="h-3 w-3" aria-hidden />
                            </span>
                            {f}
                          </li>
                        ))}
                      </ul>
                      <Button variant="gold" size="sm" className="mt-auto w-full rounded-full" onClick={() => bookService(s.eventType)} aria-label={`Check availability for ${s.title}`}>
                        <CalendarCheck className="h-3.5 w-3.5" /> Check Availability
                      </Button>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="relative mt-16 overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl sm:p-12">
          <div className="pointer-events-none absolute -left-20 top-0 h-full w-1/2 bg-gradient-to-r from-gold/20 to-transparent blur-2xl" aria-hidden />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-serif text-3xl font-light sm:text-4xl">Planning something unique?</h3>
              <p className="mt-3 max-w-xl text-ivory/60">Destination weddings, multi-day celebrations, albums, drone coverage or corporate shoots — we’ll design a collection around you.</p>
            </div>
            <LinkButton href="#contact" variant="gold" size="lg" className="rounded-full shadow-[0_10px_40px_-10px_rgb(var(--gold))]">
              Request a Custom Quote
            </LinkButton>
          </div>
        </Reveal>
        <DemoNote dark className="mt-6">All prices shown are fictional demonstration prices.</DemoNote>
      </div>
    </section>
  );
}

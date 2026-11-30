import { useState } from 'react';
import { ArrowUpRight, Check } from 'lucide-react';
import { formatINR, services } from '@/data/services';
import { useBooking } from '@/hooks/BookingContext';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { Button, LinkButton } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';
import { whatsappLink } from '@/config/site';
import { usePlan } from '@/hooks/PlanContext';

export function Services() {
  const [active, setActive] = useState(0);
  const { bookService } = useBooking();
  const { has } = usePlan();
  const pricing = has('servicePricing');
  const canBook = has('booking') !== 'none';

  return (
    <section id="services" className="section-y relative overflow-hidden bg-ink text-ivory" aria-labelledby="services-title">
      <div className="container-x">
        <SectionHeading id="services-title" dark eyebrow="Services & Packages" title={<>Crafted for the days <em className="text-gold-light">you’ll never</em> forget.</>} intro="Thoughtfully designed collections that can be tailored to your celebration. Every package includes a pre-shoot consultation and a private online gallery." />

        <div className="mt-16 grid grid-cols-1 gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-16">
          {/* Sticky image (desktop) */}
          <div className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 aspect-[4/5] overflow-hidden bg-ink-soft">
              {services.map((s, i) => (
                <div key={s.id} className={`absolute inset-0 transition-all duration-1000 ${i === active ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}>
                  <Img src={s.image} width={1000} sizes="40vw" alt={s.title} className="h-full w-full object-cover" />
                </div>
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 to-transparent" />
              <p className="absolute bottom-6 left-6 font-serif text-3xl italic text-ivory/90">{services[active].title.replace(' Photography', '')}</p>
            </div>
          </div>

          {/* Package list */}
          <ol className="lg:col-span-7">
            {services.map((s, i) => (
              <Reveal as="li" key={s.id} delay={i * 80}>
                <article
                  onMouseEnter={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  className={`group border-t border-ivory/10 py-10 transition-colors duration-500 last:border-b ${active === i ? 'lg:border-gold/50' : ''}`}
                >
                  <div className="mb-6 aspect-[16/10] overflow-hidden lg:hidden">
                    <Img src={s.image} width={900} sizes="100vw" alt={s.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex gap-5">
                      <span className="pt-2 font-sans text-[11px] font-semibold tracking-[0.25em] text-gold">0{i + 1}</span>
                      <div>
                        {s.featured && <span className="mb-3 inline-block rounded-full border border-gold/50 px-2.5 py-1 font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-gold-light">Most loved</span>}
                        <h3 className="font-serif text-3xl font-light sm:text-4xl">{s.title}</h3>
                        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory/60">{s.summary}</p>
                      </div>
                    </div>
                    {pricing && (
                    <div className="pl-9 sm:pl-0 sm:text-right">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-ivory/50">Starting from</p>
                      <p className="mt-1 font-serif text-3xl text-gold-light">{formatINR(s.priceFrom)}</p>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-ivory/40">onwards</p>
                    </div>
                    )}
                  </div>
                  {pricing && (
                  <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 pl-9 text-sm text-ivory/80 sm:grid-cols-2">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-center gap-3">
                        <Check className="h-3.5 w-3.5 shrink-0 text-gold" aria-hidden /> {f}
                      </li>
                    ))}
                  </ul>
                  )}
                  <div className="mt-8 pl-9">
                    {canBook ? (
                      <Button variant="outline-light" size="sm" onClick={() => bookService(s.eventType)} aria-label={`Check availability for ${s.title}`}>
                        Check Availability <ArrowUpRight className="h-3.5 w-3.5" />
                      </Button>
                    ) : (
                      <LinkButton href={whatsappLink(`Hello Nazir Photographer! I'd like to enquire about ${s.title}.`)} variant="outline-light" size="sm" aria-label={`Enquire about ${s.title} on WhatsApp`}>
                        Enquire on WhatsApp <ArrowUpRight className="h-3.5 w-3.5" />
                      </LinkButton>
                    )}
                  </div>
                </article>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal className="mt-20 flex flex-col items-start justify-between gap-8 border border-gold/30 p-8 sm:p-12 lg:flex-row lg:items-center">
          <div>
            <h3 className="font-serif text-3xl font-light sm:text-4xl">Planning something unique?</h3>
            <p className="mt-3 max-w-xl text-ivory/60">Destination weddings, multi-day celebrations, albums, drone coverage or corporate shoots — we’ll design a collection around you.</p>
          </div>
          <LinkButton href="#contact" variant="gold" size="lg">
            Request a Custom Quote
          </LinkButton>
        </Reveal>
        <DemoNote dark className="mt-6">{pricing ? 'All prices shown are fictional demonstration prices.' : 'Service descriptions are demo content. Pricing & packages are part of the Professional package.'}</DemoNote>
      </div>
    </section>
  );
}

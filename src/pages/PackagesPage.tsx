import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Check, Eye, Minus, ShieldCheck, Wrench, X } from 'lucide-react';
import { agency, comparison, maintenanceLabel, maintenanceTerms, plans } from '@/config/plans';
import type { Plan, PlanId } from '@/config/plans';
import { hero } from '@/data/content';
import { usePlan } from '@/hooks/PlanContext';
import { Img } from '@/components/ui/Img';
import { Reveal } from '@/components/ui/Reveal';
import { Button, LinkButton } from '@/components/ui/Button';
import { WhatsappIcon } from '@/components/ui/SocialIcons';

const agencyWhatsapp = (msg: string) => {
  const t = encodeURIComponent(msg);
  return agency.whatsappNumber ? `https://wa.me/${agency.whatsappNumber}?text=${t}` : `https://wa.me/?text=${t}`;
};

/** G-TECH sales page – the three website packages, each linked to a live preview of the Nazir Photographer demo. */
export default function PackagesPage() {
  const { plan: current, setPlan } = usePlan();
  const navigate = useNavigate();
  const preview = (id: PlanId, to = '/') => {
    setPlan(id);
    navigate(to);
  };

  useEffect(() => {
    document.title = 'Website Packages by G-TECH · Nazir Photographer demo';
    return () => {
      document.title = 'Nazir Photographer — Wedding & Portrait Photography in Chandigarh (Demo)';
    };
  }, []);

  const periodly = maintenanceTerms.period === 'month' ? 'monthly' : 'yearly';

  return (
    <div className="min-h-screen bg-ivory">
      {/* Header */}
      <header className="grain relative overflow-hidden bg-ink text-ivory">
        <div className="absolute inset-0 opacity-30">
          <Img src={hero.slides[0]} width={1800} priority alt="" className="h-full w-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 to-ink" />
        <div className="container-x relative pb-24 pt-10 md:pb-32">
          <div className="flex items-center justify-between gap-4">
            <p className="font-serif text-2xl tracking-[0.2em]">{agency.name}</p>
            <button
              type="button"
              onClick={() => preview(current.id)}
              className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-light hover:text-ivory"
            >
              <Eye className="h-3.5 w-3.5" /> Open live demo
            </button>
          </div>
          <Reveal className="mt-16 max-w-3xl md:mt-24">
            <p className="eyebrow flex items-center gap-3 text-gold-light">
              <span className="h-px w-8 bg-gold-light/60" />
              Website packages for photographers & studios
            </p>
            <h1 className="mt-6 font-serif text-5xl font-light leading-[0.98] sm:text-6xl lg:text-7xl">
              A premium website, <em className="text-gold-light">sized for your business.</em>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-ivory/70">
              Choose a package and preview it live on our Nazir Photographer demo. Every package is fully responsive, fast and built to bring in more clients.
            </p>
          </Reveal>
        </div>
      </header>

      {/* Cards */}
      <section className="container-x relative -mt-12 pb-20 md:-mt-16">
        <div className="grid gap-5 lg:grid-cols-3 lg:items-stretch">
          {plans.map((p, i) => (
            <Reveal key={p.id} delay={i * 80} className="h-full">
              <PlanCard plan={p} active={current.id === p.id} onPreview={() => preview(p.id)} />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-center text-xs text-ink-muted">{agency.note}</p>
      </section>

      {/* Comparison */}
      <section className="bg-white py-20 md:py-28">
        <div className="container-x">
          <Reveal className="mb-10 text-center">
            <p className="eyebrow text-gold-dark">Compare</p>
            <h2 className="mt-3 text-4xl font-light sm:text-5xl">What’s in each package</h2>
          </Reveal>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead>
                <tr className="border-b-2 border-ink">
                  <th className="py-4 pr-4 font-semibold text-ink-muted">Feature</th>
                  {plans.map((p) => (
                    <th key={p.id} className={`px-4 py-4 text-center ${p.id === 'professional' ? 'bg-beige/40' : ''}`}>
                      <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">{p.code}</span>
                      <span className="font-serif text-xl font-medium">{p.short}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/[0.08]">
                {comparison.map((row) => (
                  <tr key={row.label}>
                    <td className="py-3.5 pr-4 text-ink/80">{row.label}</td>
                    {row.plans.map((v, i) => (
                      <td key={i} className={`px-4 py-3.5 text-center ${i === 1 ? 'bg-beige/40' : ''}`}>
                        {v === true ? (
                          <Check className="mx-auto h-[18px] w-[18px] text-cal-available" aria-label="Included" />
                        ) : v === false ? (
                          <Minus className="mx-auto h-4 w-4 text-ink/25" aria-label="Not included" />
                        ) : (
                          <span className="text-[13px] font-medium">{v}</span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <td className="py-5" />
                  {plans.map((p, i) => (
                    <td key={p.id} className={`px-4 py-5 text-center ${i === 1 ? 'bg-beige/40' : ''}`}>
                      <button type="button" onClick={() => preview(p.id)} className="text-[11px] font-semibold uppercase tracking-[0.14em] text-gold-dark hover:underline">
                        Preview →
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-ink-muted/80">*Business Pro page count is scoped to your requirements.</p>
        </div>
      </section>

      {/* Maintenance */}
      <section id="maintenance" className="py-20 md:py-28">
        <div className="container-x">
          <Reveal className="mb-10 max-w-2xl">
            <p className="eyebrow text-gold-dark">Maintenance & support</p>
            <h2 className="mt-3 text-4xl font-light sm:text-5xl">
              {plans[0].maintenance.freeMonths} months free, then a simple {periodly} plan
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-muted">
              Every package includes {plans[0].maintenance.freeMonths} months of free maintenance after launch. After that, maintenance continues at a fixed {periodly} fee.
            </p>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-3">
            {plans.map((p) => (
              <div key={p.id} className="border border-ink/10 bg-white p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">{p.code}</p>
                <p className="mt-1 font-serif text-2xl">{p.name}</p>
                <p className="mt-4 text-sm text-ink-muted">
                  <strong className="text-ink">{p.maintenance.freeMonths} months</strong> free
                </p>
                <p className="text-sm text-ink-muted">
                  then <strong className="text-ink">{maintenanceLabel(p)}</strong>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            <div className="bg-white p-7">
              <p className="flex items-center gap-2 font-serif text-2xl">
                <ShieldCheck className="h-5 w-5 text-cal-available" /> What’s included
              </p>
              <ul className="mt-5 space-y-3 text-sm text-ink/75">
                {maintenanceTerms.included.map((t) => (
                  <li key={t} className="flex gap-3">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-cal-available" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-white p-7">
              <p className="flex items-center gap-2 font-serif text-2xl">
                <X className="h-5 w-5 text-cal-booked" /> Not included
              </p>
              <ul className="mt-5 space-y-3 text-sm text-ink/75">
                {maintenanceTerms.excluded.map((t) => (
                  <li key={t} className="flex gap-3">
                    <X className="mt-0.5 h-4 w-4 shrink-0 text-cal-booked/70" />
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-ink p-7 text-ivory">
              <p className="font-serif text-2xl">Charged separately</p>
              <p className="mt-1 text-[13px] text-ivory/55">Not part of the package or maintenance fee</p>
              <ul className="mt-5 divide-y divide-ivory/10 text-sm">
                {maintenanceTerms.separate.map((x) => (
                  <li key={x.item} className="flex items-baseline justify-between gap-4 py-2.5">
                    <span>{x.item}</span>
                    <span className="text-right text-xs text-ivory/55">{x.note}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-6 text-[13px] text-ink-muted">{maintenanceTerms.footnote}</p>
        </div>
      </section>

      {/* Try it */}
      <section className="bg-ivory-deep py-20 md:py-28">
        <div className="container-x">
          <Reveal className="mb-10">
            <p className="eyebrow text-gold-dark">Try the demo</p>
            <h2 className="mt-3 text-4xl font-light sm:text-5xl">See each package in action</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { id: 'starter' as PlanId, title: 'Portfolio, contact & WhatsApp', text: 'Elegant 5-section site with a portfolio grid, enquiry form, map and WhatsApp enquiries.', to: '/#contact' },
              { id: 'professional' as PlanId, title: 'Packages, films & enquiries', text: 'Priced shoot packages, filterable portfolio with lightbox, films, reviews and booking enquiries.', to: '/#availability' },
              { id: 'business' as PlanId, title: 'Live calendar & dashboard', text: 'Real-time available / booked dates plus an admin to manage bookings and enquiries.', to: '/demo-admin' },
            ].map((t) => {
              const p = plans.find((x) => x.id === t.id)!;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => preview(t.id, t.to)}
                  className="group flex flex-col border border-ink/10 bg-white p-7 text-left transition hover:-translate-y-0.5 hover:border-ink/40"
                >
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                    {p.code} · {p.short}
                  </span>
                  <span className="mt-3 font-serif text-2xl">{t.title}</span>
                  <span className="mt-2 flex-1 text-sm text-ink-muted">{t.text}</span>
                  <span className="mt-6 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em]">
                    Open preview <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="bg-ink py-14 text-ivory">
        <div className="container-x flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="font-serif text-3xl">Ready to build yours?</p>
            <p className="mt-1 text-sm text-ivory/60">Talk to {agency.name} about your photography website.</p>
          </div>
          <LinkButton href={agencyWhatsapp(`Hi ${agency.name}! I saw the Nazir Photographer demo and I'd like to discuss a website for my business.`)} variant="gold" size="lg">
            <WhatsappIcon className="h-4 w-4" /> Talk to {agency.name}
          </LinkButton>
        </div>
        <p className="container-x mt-10 text-[11.5px] text-ivory/40">
          Nazir Photographer is a fictional brand used for demonstration. All names, photos, prices and reviews in the demo are sample content.
        </p>
      </footer>
    </div>
  );
}

function PlanCard({ plan: p, active, onPreview }: { plan: Plan; active: boolean; onPreview: () => void }) {
  const featured = p.id === 'professional';
  return (
    <article className={`relative flex h-full flex-col p-8 shadow-[0_30px_60px_-40px_rgba(15,14,12,.45)] sm:p-9 ${featured ? 'bg-ink text-ivory' : 'bg-white'}`}>
      {p.ribbon && (
        <span
          className={`absolute right-6 top-6 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.16em] ${
            featured ? 'bg-gold text-ink' : 'border border-ink/20 text-ink/60'
          }`}
        >
          {p.ribbon}
        </span>
      )}
      <p className={`eyebrow ${featured ? 'text-gold-light' : 'text-gold-dark'}`}>{p.code}</p>
      <h2 className="mt-3 text-4xl font-light">{p.name}</h2>
      <p className={`mt-1 text-sm lg:min-h-[3em] ${featured ? 'text-ivory/60' : 'text-ink-muted'}`}>{p.audience}</p>

      <ul className={`mt-8 flex-1 space-y-3 border-t pt-7 text-sm ${featured ? 'border-ivory/15' : 'border-ink/10'}`}>
        {p.inherits && (
          <li className="flex gap-3 font-semibold">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            {p.inherits}
          </li>
        )}
        {p.features.map((f) => (
          <li key={f} className={`flex gap-3 ${featured ? 'text-ivory/80' : 'text-ink/75'}`}>
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
            {f}
          </li>
        ))}
      </ul>

      <div className={`mt-8 flex gap-3 border p-4 ${featured ? 'border-ivory/15 bg-ivory/[0.04]' : 'border-ink/10 bg-beige/30'}`}>
        <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
        <div className="text-[13.5px] leading-snug">
          <p className="font-semibold">{p.maintenance.freeMonths} months free maintenance</p>
          <p className={`mt-0.5 ${featured ? 'text-ivory/60' : 'text-ink-muted'}`}>
            Then {maintenanceLabel(p)} ·{' '}
            <a href="#maintenance" className="underline underline-offset-2 hover:text-gold">
              what’s covered
            </a>
          </p>
        </div>
      </div>

      <div className="mt-6 grid gap-2.5">
        <Button variant={featured ? 'gold' : 'primary'} size="lg" onClick={onPreview}>
          <Eye className="h-4 w-4" /> View live demo
        </Button>
        <LinkButton href={agencyWhatsapp(`Hi ${agency.name}! I'm interested in ${p.code} · ${p.name}.`)} variant={featured ? 'outline-light' : 'outline'} size="lg">
          Get this package
        </LinkButton>
      </div>
      {active && <p className={`mt-3 text-center text-[11.5px] ${featured ? 'text-gold-light' : 'text-gold-dark'}`}>● Currently previewing</p>}
    </article>
  );
}

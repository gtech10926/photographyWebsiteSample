import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronUp, LayoutDashboard, Layers, X } from 'lucide-react';
import { plans } from '@/config/plans';
import type { PlanId } from '@/config/plans';
import { usePlan } from '@/hooks/PlanContext';
import { useLockBody } from '@/hooks/useScrolled';

/** Swatch shown next to each package so the three looks are easy to tell apart. */
const swatch: Record<PlanId, string> = {
  starter: 'bg-[#b8935a]',
  professional: 'bg-[#c27a68]',
  business: 'bg-gradient-to-br from-[#f1d9a6] to-[#96743a]',
};

const tagline: Record<PlanId, string> = {
  starter: 'Clean & classic',
  professional: 'Romantic & animated',
  business: 'Luxury, 3D & live booking',
};

/**
 * Demo package switcher, kept out of the header so the navigation stays clean.
 * Desktop: a floating glass dock at the bottom of the screen that tucks away while you scroll down.
 * Mobile: a small chip that opens a bottom sheet.
 * Switching plays a short curtain so the new design is revealed rather than popping in.
 */
export function PlanDock() {
  const { plan, setPlan } = usePlan();
  const [sheet, setSheet] = useState(false);
  const [curtain, setCurtain] = useState<PlanId | null>(null);
  const [hidden, setHidden] = useState(false);
  const timers = useRef<number[]>([]);
  useLockBody(sheet);

  // Tuck the dock away while scrolling down, bring it back when scrolling up or at the top/bottom.
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const atEnd = window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      setHidden(y > 300 && y > last + 4 && !atEnd ? true : y < last - 4 || y <= 300 || atEnd ? false : (h) => h);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const switchTo = (id: PlanId) => {
    setSheet(false);
    if (id === plan.id || curtain) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPlan(id);
      window.scrollTo(0, 0);
      return;
    }
    setCurtain(id);
    // Swap the design while the curtain fully covers the page, then let it lift.
    timers.current.push(
      window.setTimeout(() => {
        setPlan(id);
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }, 480),
      window.setTimeout(() => setCurtain(null), 1300),
    );
  };

  const index = plans.findIndex((p) => p.id === plan.id);
  const next = curtain ? plans.find((p) => p.id === curtain)! : null;

  return (
    <>
      {/* ── Desktop dock ─────────────────────────────── */}
      <div
        className={`fixed bottom-6 left-1/2 z-[45] hidden -translate-x-1/2 transition-all duration-500 md:block ${
          hidden ? 'pointer-events-none translate-y-24 opacity-0' : 'translate-y-0 opacity-100'
        }`}
      >
        <div className="flex items-center gap-1 rounded-full border border-white/10 bg-[#0f0e0c]/80 p-1.5 text-ivory shadow-[0_20px_60px_-15px_rgba(0,0,0,0.6)] backdrop-blur-xl">
          <span className="flex items-center gap-2 pl-3 pr-2 text-[9px] font-bold uppercase tracking-[0.22em] text-ivory/45">
            <span className="relative flex h-1.5 w-1.5" aria-hidden>
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-gold opacity-75" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-gold" />
            </span>
            Demo
          </span>

          <div role="radiogroup" aria-label="Preview website package" className="relative grid grid-cols-3">
            <span
              className="absolute inset-y-0 left-0 w-1/3 rounded-full bg-gold shadow-[0_0_24px_-4px_rgb(var(--gold))] transition-transform duration-500 ease-[cubic-bezier(.7,0,.2,1)]"
              style={{ transform: `translateX(${index * 100}%)` }}
              aria-hidden
            />
            {plans.map((p) => {
              const active = p.id === plan.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => switchTo(p.id)}
                  title={`${p.name} — ${tagline[p.id]}`}
                  className={`relative z-10 w-[7.5rem] whitespace-nowrap rounded-full px-3 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] transition-colors duration-300 ${
                    active ? 'text-ink' : 'text-ivory/60 hover:text-ivory'
                  }`}
                >
                  {p.short}
                </button>
              );
            })}
          </div>

          <span className="mx-1 h-5 w-px bg-white/15" aria-hidden />
          {plan.flags.admin && (
            <Link to="/demo-admin" title="Admin dashboard" aria-label="Admin dashboard" className="grid h-9 w-9 place-items-center rounded-full text-ivory/60 transition-colors hover:bg-white/10 hover:text-ivory">
              <LayoutDashboard className="h-4 w-4" />
            </Link>
          )}
          <Link
            to="/packages"
            className="flex items-center gap-1.5 rounded-full px-3.5 py-2.5 text-[10px] font-bold uppercase tracking-[0.16em] text-gold-light transition-colors hover:bg-white/10 hover:text-ivory"
          >
            Packages <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>

      {/* ── Mobile chip ──────────────────────────────── */}
      <div className="pointer-events-none fixed inset-x-0 bottom-4 z-[45] flex justify-center md:hidden">
      <button
        type="button"
        onClick={() => setSheet(true)}
        aria-haspopup="dialog"
        aria-expanded={sheet}
        tabIndex={hidden ? -1 : 0}
        className={`flex items-center gap-2 rounded-full border border-white/10 bg-[#0f0e0c]/85 py-2 pl-2 pr-3.5 text-ivory shadow-xl backdrop-blur-xl transition-all duration-500 ${
          hidden ? 'translate-y-20 opacity-0' : 'pointer-events-auto'
        }`}
      >
        <span className={`grid h-7 w-7 place-items-center rounded-full ${swatch[plan.id]}`} aria-hidden>
          <Layers className="h-3.5 w-3.5 text-ink" />
        </span>
        <span className="text-left leading-none">
          <span className="block text-[8px] font-bold uppercase tracking-[0.22em] text-ivory/45">Demo package</span>
          <span className="mt-1 block text-[11px] font-bold uppercase tracking-[0.12em]">{plan.short}</span>
        </span>
        <ChevronUp className="h-4 w-4 text-ivory/50" aria-hidden />
      </button>
      </div>

      {/* ── Mobile bottom sheet ──────────────────────── */}
      <div
        className={`fixed inset-0 z-[150] md:hidden ${sheet ? '' : 'pointer-events-none'}`}
        role="dialog"
        aria-modal="true"
        aria-label="Choose a demo package"
        {...(!sheet ? { inert: '' as unknown as boolean } : {})}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={() => setSheet(false)}
          className={`absolute inset-0 bg-ink/60 backdrop-blur-sm transition-opacity duration-500 ${sheet ? 'opacity-100' : 'opacity-0'}`}
        />
        <div
          className={`absolute inset-x-0 bottom-0 rounded-t-[1.75rem] bg-[#151310] px-5 pb-8 pt-3 text-ivory shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.2,.8,.2,1)] ${
            sheet ? 'translate-y-0' : 'translate-y-full'
          }`}
        >
          <span className="mx-auto mb-5 block h-1 w-10 rounded-full bg-white/20" aria-hidden />
          <div className="mb-5 flex items-center justify-between">
            <div>
              <p className="text-[9px] font-bold uppercase tracking-[0.25em] text-ivory/45">G-TECH demo</p>
              <p className="mt-1 font-serif text-2xl">Preview a package</p>
            </div>
            <button type="button" onClick={() => setSheet(false)} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full bg-white/10">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="space-y-2.5">
            {plans.map((p) => {
              const active = p.id === plan.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => switchTo(p.id)}
                  aria-pressed={active}
                  className={`flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors ${
                    active ? 'border-gold bg-gold/10' : 'border-white/10 bg-white/[0.03] active:bg-white/10'
                  }`}
                >
                  <span className={`h-10 w-10 shrink-0 rounded-full ${swatch[p.id]}`} aria-hidden />
                  <span className="min-w-0 flex-1">
                    <span className="block text-[9px] font-bold uppercase tracking-[0.22em] text-ivory/45">{p.code}</span>
                    <span className="mt-0.5 block font-semibold">{p.name}</span>
                    <span className="mt-0.5 block text-xs text-ivory/55">{tagline[p.id]}</span>
                  </span>
                  {active && <Check className="h-5 w-5 shrink-0 text-gold" aria-hidden />}
                </button>
              );
            })}
          </div>
          <div className="mt-5 grid grid-cols-2 gap-2.5 text-[10px] font-bold uppercase tracking-[0.16em]">
            <Link to="/packages" className="flex items-center justify-center gap-1.5 rounded-full bg-gold py-3.5 text-ink">
              Compare packages <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
            {plan.flags.admin ? (
              <Link to="/demo-admin" className="flex items-center justify-center gap-1.5 rounded-full border border-white/15 py-3.5">
                <LayoutDashboard className="h-3.5 w-3.5" /> Admin
              </Link>
            ) : (
              <button type="button" onClick={() => setSheet(false)} className="rounded-full border border-white/15 py-3.5 text-[10px] font-bold uppercase tracking-[0.16em]">
                Keep browsing
              </button>
            )}
          </div>
        </div>
      </div>

      {/* ── Switch curtain ───────────────────────────── */}
      {next && (
        <div className="fixed inset-0 z-[300] grid animate-curtain place-items-center bg-[#0f0e0c] text-ivory" aria-live="polite">
          <div className="overflow-hidden text-center">
            <p className="animate-maskUp text-[10px] font-bold uppercase tracking-[0.4em] text-ivory/50">{next.code}</p>
            <p className="mt-3 animate-maskUp font-serif text-5xl font-light italic [animation-delay:80ms] sm:text-7xl">{next.name}</p>
            <span className={`mx-auto mt-6 block h-px w-24 ${swatch[next.id]}`} aria-hidden />
          </div>
        </div>
      )}
    </>
  );
}

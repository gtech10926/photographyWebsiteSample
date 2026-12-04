import { useEffect, useMemo, useState } from 'react';
import { navLinksFor, site } from '@/config/site';
import { usePlan } from '@/hooks/PlanContext';
import { useActiveSection, useLockBody, useScrolled } from '@/hooks/useScrolled';
import { LinkButton } from '@/components/ui/Button';
import { InstagramIcon, YoutubeIcon } from '@/components/ui/SocialIcons';
import { Logo } from './Logo';

/** "Live" pill that opens the YouTube live stream in a new tab. */
function LiveButton({ light, className = '', onClick }: { light: boolean; className?: string; onClick?: () => void }) {
  return (
    <a
      href={site.social.youtubeLive}
      target="_blank"
      rel="noopener noreferrer"
      onClick={onClick}
      aria-label="Watch live on YouTube (opens in a new tab)"
      className={`group inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] transition-colors ${
        light ? 'border-ivory/40 text-ivory hover:border-red-500 hover:bg-red-600' : 'border-ink/20 text-ink hover:border-red-600 hover:bg-red-600 hover:text-white'
      } ${className}`}
    >
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-red-500 opacity-75 group-hover:bg-white" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-red-500 group-hover:bg-white" />
      </span>
      Live
    </a>
  );
}

export function Navbar() {
  const scrolled = useScrolled(60);
  const { plan } = usePlan();
  const navLinks = useMemo(() => navLinksFor(plan.flags), [plan]);
  const sectionIds = useMemo(() => navLinks.map((l) => l.href.slice(1)), [navLinks]);
  const active = useActiveSection(sectionIds);
  const canBook = plan.flags.booking !== 'none';
  const bookHref = canBook ? '#availability' : '#contact';
  const bookLabel = canBook ? 'Book a Shoot' : 'Enquire Now';
  const [open, setOpen] = useState(false);
  useLockBody(open);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Business Pro keeps a dark floating glass bar; the other packages turn ivory on scroll.
  const noir = plan.id === 'business';
  const solid = scrolled && !open;
  const light = !scrolled || open || noir;
  const bar = !solid
    ? 'bg-transparent py-5 lg:py-7'
    : noir
      ? 'py-3'
      : 'bg-ivory/90 py-3 shadow-[0_1px_0_rgba(15,14,12,0.08)] backdrop-blur-md';

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`transition-all duration-500 ${bar}`}>
      <nav
        className={`container-x flex items-center justify-between transition-all duration-500 ${
          noir && solid
            ? 'mx-3 w-auto rounded-full border border-white/10 bg-[#0f0e0c]/75 py-2.5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)] backdrop-blur-xl sm:mx-6 sm:!px-6 lg:mx-auto lg:max-w-[1200px] lg:!px-8'
            : ''
        }`}
        aria-label="Main navigation"
      >
        <Logo light={light} className="relative z-[60]" />

        <ul className="hidden items-center gap-8 xl:flex">
          {navLinks.map((l) => {
            const isActive = active === l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative py-2 text-[11px] font-semibold uppercase tracking-[0.2em] transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:bg-gold after:transition-transform after:duration-500 ${
                    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'
                  } ${light ? 'text-ivory/90 hover:text-ivory' : 'text-ink/80 hover:text-ink'}`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className={`hidden items-center gap-4 lg:flex ${light ? 'text-ivory/80' : 'text-ink/70'}`}>
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (demo link)" className="transition-colors hover:text-gold">
              <InstagramIcon className="h-[18px] w-[18px]" />
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube (demo link)" className="transition-colors hover:text-gold">
              <YoutubeIcon className="h-5 w-5" />
            </a>
          </div>
          {plan.flags.films && <LiveButton light={light} className="relative z-[60]" />}
          <LinkButton
            href={bookHref}
            variant={noir && solid ? 'gold' : light ? 'outline-light' : 'primary'}
            size="sm"
            className={`relative z-[60] hidden sm:inline-flex ${noir ? 'rounded-full' : ''}`}
          >
            {bookLabel}
          </LinkButton>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`relative z-[60] -mr-2 flex h-11 w-11 flex-col items-center justify-center gap-[7px] xl:hidden ${light ? 'text-ivory' : 'text-ink'}`}
          >
            <span className={`block h-px w-7 bg-current transition-all duration-500 ${open ? 'translate-y-[4px] rotate-45' : ''}`} />
            <span className={`block h-px bg-current transition-all duration-500 ${open ? 'w-7 -translate-y-[4px] -rotate-45' : 'w-5 self-end mr-2'}`} />
          </button>
        </div>
      </nav>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        className={`fixed inset-0 z-50 flex flex-col bg-ink transition-[clip-path] duration-700 ease-[cubic-bezier(.7,0,.2,1)] xl:hidden ${
          open ? '[clip-path:circle(150%_at_calc(100%-2.5rem)_2.5rem)]' : 'pointer-events-none [clip-path:circle(0%_at_calc(100%-2.5rem)_2.5rem)]'
        }`}
        aria-hidden={!open}
        // inert keeps hidden links out of the tab order
        {...(!open ? { inert: '' as unknown as boolean } : {})}
      >
        <div className="container-x flex flex-1 flex-col justify-center pt-24">
          <ul className="space-y-1">
            {navLinks.map((l, i) => (
              <li key={l.href} className="overflow-hidden">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`group flex items-baseline gap-5 py-1.5 font-serif text-[2.6rem] font-light leading-tight text-ivory transition-all duration-700 sm:text-6xl ${
                    open ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0'
                  }`}
                  style={{ transitionDelay: open ? `${180 + i * 60}ms` : '0ms' }}
                >
                  <span className="font-sans text-[10px] tracking-[0.3em] text-gold">0{i + 1}</span>
                  <span className="transition-colors group-hover:text-gold-light group-hover:italic">{l.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div className={`container-x flex flex-wrap items-center justify-between gap-6 border-t border-ivory/10 py-8 transition-opacity duration-700 ${open ? 'opacity-100 delay-500' : 'opacity-0'}`}>
          <LinkButton href={bookHref} variant="gold" onClick={() => setOpen(false)}>
            {bookLabel}
          </LinkButton>
          <div className="flex flex-wrap items-center gap-6 text-ivory/70">
            {plan.flags.films && <LiveButton light onClick={() => setOpen(false)} />}
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-gold">
              <InstagramIcon className="h-4 w-4" /> Instagram
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-xs uppercase tracking-[0.2em] hover:text-gold">
              <YoutubeIcon className="h-4 w-4" /> YouTube
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}

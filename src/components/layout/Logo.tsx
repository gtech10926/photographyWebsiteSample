import { site } from '@/config/site';

export function Logo({ light, className = '' }: { light?: boolean; className?: string }) {
  return (
    <a href="#home" className={`group inline-flex flex-col leading-none ${className}`} aria-label={`${site.brand.name} — back to top`}>
      <span className={`font-serif text-[1.65rem] font-medium tracking-wide transition-colors ${light ? 'text-ivory' : 'text-ink'}`}>
        Nazir<span className="italic text-gold">.</span>
      </span>
      <span className={`mt-1 text-[8.5px] font-semibold uppercase tracking-[0.42em] transition-colors ${light ? 'text-ivory/70' : 'text-ink-muted'}`}>
        Photographer
      </span>
    </a>
  );
}

import { Link } from 'react-router-dom';
import { ArrowUp } from 'lucide-react';
import { navLinksFor, site } from '@/config/site';
import { usePlan } from '@/hooks/PlanContext';
import { services } from '@/data/services';
import { InstagramIcon, YoutubeIcon } from '@/components/ui/SocialIcons';
import { Logo } from './Logo';

export function Footer() {
  const { plan } = usePlan();
  const navLinks = navLinksFor(plan.flags);
  return (
    <footer className="bg-ink text-ivory" aria-label="Site footer">
      <div className="container-x border-b border-ivory/10 py-16 sm:py-20">
        <p className="max-w-4xl font-serif text-4xl font-light leading-tight sm:text-6xl">
          {site.brand.tagline.split('.')[0]}. <em className="text-gold-light">{site.brand.tagline.split('.')[1]?.trim()}.</em>
        </p>
      </div>
      <div className="container-x grid grid-cols-1 gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Logo light />
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-ivory/60">{site.brand.description}</p>
          <div className="mt-6 flex gap-4 text-ivory/70">
            <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (demo link)" className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold">
              <InstagramIcon className="h-4 w-4" />
            </a>
            <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" aria-label="YouTube (demo link)" className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/20 transition-colors hover:border-gold hover:text-gold">
              <YoutubeIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
        <nav className="lg:col-span-2" aria-label="Footer navigation">
          <p className="eyebrow text-gold-light">Explore</p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/70">
            {navLinks.map((l) => (
              <li key={l.href}><a href={l.href} className="hover:text-ivory">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <div className="lg:col-span-3">
          <p className="eyebrow text-gold-light">Services</p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/70">
            {services.map((s) => (
              <li key={s.id}><a href="#services" className="hover:text-ivory">{s.title}</a></li>
            ))}
            <li><a href="#contact" className="hover:text-ivory">Events & Lifestyle</a></li>
          </ul>
        </div>
        <div className="lg:col-span-3">
          <p className="eyebrow text-gold-light">Contact <span className="normal-case tracking-normal text-ivory/40">(demo)</span></p>
          <ul className="mt-5 space-y-3 text-sm text-ivory/70">
            <li>{site.contact.city}</li>
            <li><a href={site.contact.phoneHref} className="hover:text-ivory">{site.contact.phoneDisplay}</a></li>
            <li><a href={`mailto:${site.contact.email}`} className="break-all hover:text-ivory">{site.contact.email}</a></li>
            <li><a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">Instagram</a> · <a href={site.social.youtube} target="_blank" rel="noopener noreferrer" className="hover:text-ivory">YouTube</a></li>
          </ul>
        </div>
      </div>
      <div className="container-x flex flex-col gap-4 border-t border-ivory/10 py-8 pb-24 text-xs text-ivory/50 sm:pb-8 sm:pr-28 lg:pr-32 sm:flex-row sm:items-center sm:justify-between">
        <p>© {site.copyrightYear} {site.brand.name}. All Rights Reserved.</p>
        <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <span>{site.agency.credit} · Demo content only</span>
          {plan.flags.admin && <Link to="/demo-admin" className="underline-offset-4 hover:text-ivory hover:underline">Demo Admin</Link>}
          <Link to="/packages" className="underline-offset-4 hover:text-ivory hover:underline">G-TECH Packages</Link>
          <a href="#home" className="inline-flex items-center gap-1.5 hover:text-ivory" aria-label="Back to top">
            Top <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </p>
      </div>
    </footer>
  );
}

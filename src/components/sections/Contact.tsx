import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { site, whatsappLink } from '@/config/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { LinkButton } from '@/components/ui/Button';
import { DemoNote } from '@/components/ui/DemoNote';
import { InstagramIcon, WhatsappIcon, YoutubeIcon } from '@/components/ui/SocialIcons';
import { BookingForm } from './BookingForm';

export function Contact() {
  const c = site.contact;
  const items = [
    { icon: MapPin, label: 'Studio', value: c.address, href: c.mapLink },
    { icon: Phone, label: 'Phone', value: c.phoneDisplay, href: c.phoneHref },
    { icon: Mail, label: 'Email', value: c.email, href: `mailto:${c.email}` },
    { icon: Clock, label: 'Hours', value: c.hours },
  ];
  return (
    <section id="contact" className="section-y bg-ivory" aria-labelledby="contact-title">
      <div className="container-x grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <SectionHeading id="contact-title" eyebrow="Get in Touch" title={<>Let’s create something <em className="text-gold-dark">timeless</em>.</>} intro="Have a question, an idea or a date in mind? Write to us — we’d love to hear your story." />

          <Reveal delay={100}>
            <p className="mt-10 font-serif text-2xl">{site.brand.name}</p>
            <p className="text-sm text-ink-muted">{c.city}</p>
            <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
              {items.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-5 py-4">
                  <Icon className="h-4 w-4 shrink-0 text-gold-dark" strokeWidth={1.6} />
                  <span className="w-16 shrink-0 text-[10px] font-semibold uppercase tracking-[0.22em] text-ink-muted">{label}</span>
                  {href ? (
                    <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="min-w-0 break-words text-sm font-medium underline-offset-4 hover:text-gold-dark hover:underline">
                      {value}
                    </a>
                  ) : (
                    <span className="text-sm font-medium">{value}</span>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <LinkButton href={whatsappLink()} variant="primary" className="!bg-[#1f7a4d] hover:!bg-[#17603c]">
                <WhatsappIcon className="h-4 w-4" /> WhatsApp Enquiry
              </LinkButton>
              <LinkButton href={site.social.instagram} variant="outline" aria-label="Instagram (demo link)">
                <InstagramIcon className="h-4 w-4" /> Instagram
              </LinkButton>
              <LinkButton href={site.social.youtube} variant="outline" aria-label="YouTube (demo link)">
                <YoutubeIcon className="h-4 w-4" /> YouTube
              </LinkButton>
            </div>
            <DemoNote className="mt-6">All contact details, the phone/WhatsApp number and social links are demo placeholders and do not belong to a real business.</DemoNote>
          </Reveal>
        </div>

        <div className="flex flex-col gap-8 lg:col-span-7">
          <Reveal className="border border-ink/10 bg-white p-5 sm:p-10">
            <h3 className="mb-8 font-serif text-3xl font-light">Send us a message</h3>
            <BookingForm variant="contact" />
          </Reveal>
          <Reveal delay={100} className="relative aspect-[16/9] overflow-hidden bg-beige sm:aspect-[21/9]">
            <iframe
              title="Map placeholder — Chandigarh, India"
              src={c.mapEmbedUrl}
              className="absolute inset-0 h-full w-full grayscale-[0.85] sepia-[0.15] transition duration-700 hover:grayscale-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <span className="pointer-events-none absolute bottom-3 left-3 bg-ivory/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-ink">Map placeholder · Chandigarh</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

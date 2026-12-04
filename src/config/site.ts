/**
 * CENTRAL SITE CONFIGURATION
 * --------------------------
 * Every brand, contact and social detail lives here.
 * ⚠️ All values below are DEMO / PLACEHOLDER content created by G-TECH.
 * Replace them with the real client's details before going live.
 */
export const site = {
  brand: {
    name: 'Nazir Photographer',
    shortName: 'Nazir',
    tagline: 'Capturing Stories. Creating Memories.',
    description:
      'Premium wedding, pre-wedding, portrait, event and lifestyle photography — told with emotion, crafted with intention.',
    foundedYear: 2018,
  },
  photographer: {
    name: 'Nazir Khan',
    professionalName: 'Nazir Photographer',
    experience: '8+ Years',
    location: 'Chandigarh, India',
    specialization: 'Wedding, Pre-Wedding, Portrait and Event Photography',
  },
  contact: {
    // DEMO contact details — not real. Replace before launch.
    phoneDisplay: '+91 98765 00000',
    phoneHref: 'tel:+919876500000',
    whatsappNumber: '919876500000', // international format, digits only
    whatsappMessage: 'Hello Nazir Photographer! I would like to enquire about a photoshoot.',
    email: 'hello@nazirphotographer.example',
    address: 'Sector 17, Chandigarh, India',
    city: 'Chandigarh, India',
    hours: 'Mon – Sat · 10:00 – 19:00',
    // Google Maps embed (generic city search, no API key needed)
    mapEmbedUrl: 'https://www.google.com/maps?q=Sector+17,+Chandigarh,+India&output=embed',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=Sector+17+Chandigarh',
  },
  social: {
    // DEMO URLs — replace with the client's real profiles.
    instagram: 'https://www.instagram.com/',
    instagramHandle: '@nazirphotographer.demo',
    youtube: 'https://www.youtube.com/',
    youtubeLabel: 'Nazir Photographer Films (demo channel)',
    // Live stream link. For a real channel use: https://www.youtube.com/@<handle>/live
    // (it opens the current live stream, or the channel when nothing is live).
    youtubeLive: 'https://www.youtube.com/',
  },
  /**
   * PAYMENTS — where clients send money (shown in WhatsApp payment requests and on receipts).
   * DEMO values: replace with the studio's real PhonePe number and UPI ID before launch.
   */
  payments: {
    payeeName: 'Nazir Photographer',
    phonePeNumber: '+91 98765 00000',
    upiId: 'nazirphotographer@ybl',
    /** Advance asked for to confirm a date, as % of the package price */
    advancePercent: 30,
    gstNote: 'Prices are inclusive of all taxes.',
  },
  agency: {
    name: 'G-TECH',
    credit: 'Website concept by G-TECH',
  },
  copyrightYear: 2026,
  /** Shown in a few places so nobody mistakes the demo for a live business. */
  isDemo: true,
} as const;

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Availability', href: '#availability' },
  { label: 'Films', href: '#films' },
  { label: 'Contact', href: '#contact' },
] as const;

/** Nav links for a package: Starter has no Availability or Films section. */
export const navLinksFor = (f: { booking: string; films: boolean }) =>
  navLinks.filter((l) => (l.href !== '#availability' || f.booking !== 'none') && (l.href !== '#films' || f.films));

export const whatsappLink = (text: string = site.contact.whatsappMessage) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;

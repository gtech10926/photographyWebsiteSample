import type { Film, InstagramPost, Stat, Testimonial } from '@/types';

/* ------------------------------------------------------------------ */
/*  Hero                                                               */
/* ------------------------------------------------------------------ */
export const hero = {
  eyebrow: 'Wedding · Pre-Wedding · Portrait · Events',
  heading: 'Every Frame Tells a Story.',
  text: 'We capture the emotions, details and unforgettable moments that make your story yours.',
  /** Slow cross-fading background slideshow (Unsplash ids — demo images) */
  slides: ['1604017011826-d3b4c23f8914', '1544078751-58fee2d8a03b', '1587271407850-8d438ca9fdf2'],
};

/* ------------------------------------------------------------------ */
/*  About                                                              */
/* ------------------------------------------------------------------ */
export const about = {
  heading: 'Stories told with light, patience and heart.',
  body: 'Photography is more than capturing a picture. It is about preserving emotions, telling stories and creating memories that last forever. At Nazir Photographer, we believe every couple, every celebration and every special moment has a unique story worth remembering.',
  secondary:
    'Based in Chandigarh and travelling across India, our small team blends quiet documentary candids with refined editorial portraiture — so your gallery feels like you, only timeless.',
  portrait: '1542038784456-1ea8e935640e',
  detail: '1597157639073-69284dc0fdaf',
  signature: 'Nazir Khan',
};

/** ⚠️ DEMONSTRATION STATISTICS — fictional numbers for the demo website. */
export const stats: Stat[] = [
  { value: 250, suffix: '+', label: 'Happy Clients' },
  { value: 300, suffix: '+', label: 'Events Captured' },
  { value: 8, suffix: '+', label: 'Years of Experience' },
  { value: 50, suffix: '+', label: 'Wedding Films' },
];

/* ------------------------------------------------------------------ */
/*  Films — SAMPLE third-party YouTube videos, used only to demonstrate */
/*  the embedded player. Replace with the client's own video IDs.      */
/* ------------------------------------------------------------------ */
export const films: Film[] = [
  { id: 'f1', title: 'A Celebration in Colour', category: 'Wedding Highlights', youtubeId: '9Ait1tTg0G4', poster: '1587271407850-8d438ca9fdf2', credit: 'Sample video · Bittu ka love' },
  { id: 'f2', title: 'Two Hearts, One Journey', category: 'Pre-Wedding Film', youtubeId: '8GD7qV8gJBs', poster: '1604017011826-d3b4c23f8914', credit: 'Sample video · Golden Vows photography' },
  { id: 'f3', title: 'Anand Karaj, Cinematic', category: 'Cinematic Wedding Story', youtubeId: 'CJzwy3E2skI', poster: '1460978812857-470ed1c77af0', credit: 'Sample video · Nataraj Studios Wedding Cinema' },
  { id: 'f4', title: 'The Love Story', category: 'Engagement Film', youtubeId: 'fQ0gpdDknSM', poster: '1467810563316-b5476525c0f9', credit: 'Sample video · Viral Edge Media' },
  { id: 'f5', title: 'A Day Behind the Lens', category: 'Behind the Scenes', youtubeId: 'qnOKn8hislc', poster: '1471341971476-ae15ff5dd4ea', credit: 'Sample video · Michael Yang' },
];

/* ------------------------------------------------------------------ */
/*  Instagram — static sample posts (no live feed is fetched).         */
/* ------------------------------------------------------------------ */
export const instagramPosts: InstagramPost[] = [
  { id: 'i1', image: '1525258946800-98cfd641d0de', alt: 'Blush bridal bouquet', likes: 1284 },
  { id: 'i2', image: '1597157639073-69284dc0fdaf', alt: 'Bridal mehndi detail', likes: 2310 },
  { id: 'i3', image: '1513278974582-3e1b4a4fa21e', alt: 'Sunlit reception venue', likes: 864 },
  { id: 'i4', image: '1591604466107-ec97de577aff', alt: 'Couple portrait by the lake', likes: 1902 },
  { id: 'i5', image: '1507504031003-b417219a0fde', alt: 'Mr & Mrs wooden sign', likes: 743 },
  { id: 'i6', image: '1516589178581-6cd7833ae3b2', alt: 'Heart-shaped hands at sunset', likes: 3120 },
  { id: 'i7', image: '1465495976277-4387d4b0b4c6', alt: 'Hands with wedding rings', likes: 1456 },
  { id: 'i8', image: '1469371670807-013ccf25f16a', alt: 'Floral wedding aisle', likes: 998 },
  { id: 'i9', image: '1554151228-14d9def656e4', alt: 'Freckled portrait', likes: 1677 },
];

/* ------------------------------------------------------------------ */
/*  Testimonials — FICTIONAL demo reviews and names.                   */
/* ------------------------------------------------------------------ */
export const testimonials: Testimonial[] = [
  { id: 't1', quote: 'Every photograph tells a beautiful story. Nazir captured our wedding exactly the way we imagined — the laughter, the tears and every little ritual in between.', name: 'Simran & Arjun', event: 'Wedding · Chandigarh', image: '1591604466107-ec97de577aff' },
  { id: 't2', quote: 'Professional, creative and incredibly passionate. We loved every moment of our pre-wedding shoot — it never felt posed, just like a day out together.', name: 'Meher & Kabir', event: 'Pre-Wedding · Kasauli', image: '1604017011826-d3b4c23f8914' },
  { id: 't3', quote: 'An amazing experience from the first meeting to the final photographs. The gallery arrived early and our families still can’t stop sharing it.', name: 'Aisha & Rehan', event: 'Engagement · Mohali', image: '1520854221256-17451cc331bf' },
  { id: 't4', quote: 'Calm, kind and wonderfully organised on a hectic day. The portraits of my parents are the most precious thing we own.', name: 'Harleen Kaur', event: 'Family Portraits · Panchkula', image: '1623091410901-00e2d268901f' },
];

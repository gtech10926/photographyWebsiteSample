/**
 * ─────────────────────────────────────────────────────────────
 *  G-TECH WEBSITE PACKAGES
 *  Each package switches features of the Nazir Photographer demo
 *  on/off so a prospective client can see exactly what they get.
 * ─────────────────────────────────────────────────────────────
 */
export type PlanId = 'starter' | 'professional' | 'business';

export interface PlanFeatures {
  /** Packages with prices & feature lists (Starter shows simple service cards) */
  servicePricing: boolean;
  /** Category filters, masonry, load-more & lightbox (Starter gets a simple grid) */
  advancedPortfolio: boolean;
  /** Films section + YouTube Live button */
  films: boolean;
  testimonials: boolean;
  /** none → WhatsApp/contact only · enquiry → booking enquiry form · full → live availability calendar */
  booking: 'none' | 'enquiry' | 'full';
  /** Admin dashboard: bookings calendar, enquiries, date management */
  admin: boolean;
}

export interface Plan {
  id: PlanId;
  code: string;
  name: string;
  short: string;
  ribbon?: string;
  audience: string;
  features: string[];
  inherits?: string;
  flags: PlanFeatures;
  /** Free maintenance period, then a recurring fee (see maintenanceTerms) */
  maintenance: { freeMonths: number; fee: number };
}

export const plans: Plan[] = [
  {
    id: 'starter',
    code: 'Package A',
    name: 'Starter Website',
    short: 'Starter',
    audience: 'For individuals and small businesses',
    features: [
      'Up to 5 website pages',
      'Premium responsive design',
      'Home, About, Portfolio, Services and Contact',
      'WhatsApp integration',
      'Contact / enquiry form',
      'Social media integration',
      'Google Maps integration',
      'Basic SEO setup',
      'Mobile, tablet and desktop support',
    ],
    flags: { servicePricing: false, advancedPortfolio: false, films: false, testimonials: false, booking: 'none', admin: false },
    maintenance: { freeMonths: 3, fee: 999 },
  },
  {
    id: 'professional',
    code: 'Package B',
    name: 'Professional Website',
    short: 'Professional',
    ribbon: 'Most popular',
    audience: 'For growing businesses and professionals',
    inherits: 'Everything in Starter',
    features: [
      'Up to 10 pages',
      'Premium custom UI/UX',
      'Advanced portfolio with filters and lightbox',
      'Service packages and pricing',
      'Booking / enquiry functionality',
      'Testimonials and reviews section',
      'Films & YouTube Live section',
      'Advanced SEO setup',
      'Performance optimisation',
      'Content management options',
    ],
    flags: { servicePricing: true, advancedPortfolio: true, films: true, testimonials: true, booking: 'enquiry', admin: false },
    maintenance: { freeMonths: 3, fee: 2999 },
  },
  {
    id: 'business',
    code: 'Package C',
    name: 'Business Pro',
    short: 'Business Pro',
    ribbon: 'Advanced solution',
    audience: 'For businesses needing complete digital management',
    inherits: 'Everything in Professional',
    features: [
      'Custom admin dashboard',
      'Backend and database integration',
      'Customer / enquiry management',
      'Live availability calendar booking',
      'Available and booked date management',
      'Service and pricing management',
      'Booking and enquiry tracking',
      'User authentication',
      'Email notifications',
      'Custom business workflows',
      'Reports and analytics dashboard',
    ],
    flags: { servicePricing: true, advancedPortfolio: true, films: true, testimonials: true, booking: 'full', admin: true },
    maintenance: { freeMonths: 3, fee: 4999 },
  },
];

export const defaultPlan: PlanId = 'business';

export const getPlan = (id: PlanId) => plans.find((p) => p.id === id)!;

/**
 * Maintenance & support terms shown on /packages.
 * Free maintenance is NOT unlimited – it covers only the items in `included`.
 */
export const maintenanceTerms = {
  /** Billing period for the recurring maintenance fee: 'month' or 'year' */
  period: 'month' as 'month' | 'year',
  included: [
    'Bug fixes related to delivered features',
    'Security and dependency updates',
    'Basic technical support',
    'Website availability checks',
    'Routine backups, where supported',
  ],
  excluded: [
    'New features',
    'Major redesigns',
    'Additional pages',
    'New integrations',
    'Large content changes',
    'Third-party subscription charges',
  ],
  separate: [
    { item: 'Hosting', note: 'Charged separately' },
    { item: 'Domain renewal', note: 'Charged separately (yearly)' },
    { item: 'Business email', note: 'Charged separately' },
    { item: 'SMS / email / payment providers', note: 'Billed by the provider' },
  ],
  footnote: 'Work outside maintenance (new features, pages, integrations or redesigns) is quoted separately before we start.',
};

export const maintenanceLabel = (p: Plan) => `₹${p.maintenance.fee.toLocaleString('en-IN')}/${maintenanceTerms.period}`;

/** G-TECH contact used on the packages page – fill these in before sharing. */
export const agency = {
  name: 'G-TECH',
  whatsappNumber: '', // e.g. '919876543210' – empty opens WhatsApp share sheet
  email: '', // e.g. 'hello@gtech.example'
  note: 'Domain, hosting and third-party services (SMS / email providers) are billed separately unless agreed otherwise.',
};

type Cell = boolean | string;

/** Rows for the comparison table on /packages. */
export const comparison: { label: string; plans: [Cell, Cell, Cell] }[] = [
  { label: 'Pages', plans: ['Up to 5', 'Up to 10', 'Unlimited*'] },
  { label: 'Premium responsive design', plans: [true, true, true] },
  { label: 'WhatsApp, Maps & social integration', plans: [true, true, true] },
  { label: 'Contact / enquiry form', plans: [true, true, true] },
  { label: 'SEO setup', plans: ['Basic', 'Advanced', 'Advanced'] },
  { label: 'Portfolio gallery', plans: ['Simple grid', 'Filters & lightbox', 'Filters & lightbox'] },
  { label: 'Service packages & pricing', plans: [false, true, true] },
  { label: 'Films & YouTube Live', plans: [false, true, true] },
  { label: 'Testimonials & reviews', plans: [false, true, true] },
  { label: 'Online booking', plans: [false, 'Enquiry form', 'Live calendar'] },
  { label: 'Admin dashboard & login', plans: [false, false, true] },
  { label: 'Enquiry / customer management', plans: [false, false, true] },
  { label: 'Available & booked date management', plans: [false, false, true] },
  { label: 'Email notifications', plans: [false, false, true] },
  { label: 'Reports & analytics', plans: [false, false, true] },
  { label: 'Free maintenance', plans: plans.map((p) => `${p.maintenance.freeMonths} months`) as [string, string, string] },
  { label: 'Maintenance after free period', plans: plans.map(maintenanceLabel) as [string, string, string] },
];

// ─────────────────────────────────────────────────────────────
// Business details used across the whole site. Edit these here.
// ─────────────────────────────────────────────────────────────
export const SITE = {
  name: 'AI Clinic',
  domain: 'aiclinic.nz',
  url: 'https://aiclinic.nz',
  tagline: 'Custom AI, built for your business',
  description:
    'AI Clinic designs and builds bespoke AI solutions for New Zealand businesses: custom automations, dashboards and apps. Backed by decades of IT experience at Computer Clinic, Christchurch.',
  email: 'hello@computerclinic.nz',
  phone: '03 390 9192',
  phoneHref: '+6433909192',
  bookingUrl: 'https://www.computerclinic.nz/book-appointment',
  address: '4/36 Settlers Crescent, Ferrymead, Christchurch 8023',
  parent: { name: 'Computer Clinic', url: 'https://www.computerclinic.nz' },
  cta: 'Book a consultation',
};

// ─────────────────────────────────────────────────────────────
// Design. Options: 'classic' (the original v1 look) | 'ledger' | 'signal' | 'console'
// Each design has its own layout (src/designs/<id>/).
// `showPicker: true` shows a floating "Design" button so you can preview each one.
// Once you've chosen, set `default` and `showPicker: false` — only that design is
// then built into the site.
// ─────────────────────────────────────────────────────────────
export const DESIGN = {
  default: 'classic' as import('./designs/registry').DesignId,
  showPicker: true,
};

export const NAV = [
  { href: '/services/', label: 'Services' },
  { href: '/case-studies/', label: 'Case Studies' },
  { href: '/about/', label: 'About' },
  { href: '/blog/', label: 'Blog' },
  { href: '/contact/', label: 'Contact' },
];

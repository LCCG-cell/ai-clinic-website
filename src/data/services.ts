// Services shown on the home page and the Services page.
// `icon` is an SVG path (24x24, stroke) — see src/components/Icon.astro.
// `core: true` services are the three pillars featured on the home page.
export const SERVICES = [
  {
    slug: 'automations',
    core: true,
    title: 'Custom Automations',
    icon: 'M13 2L3 14h9l-1 8 10-12h-9l1-8z',
    summary: 'Hand the repetitive work to AI: data entry, inboxes, quotes, documents and follow-ups.',
    points: [
      'Email and document processing that reads, sorts and drafts for you',
      'Connects the tools you already use: Microsoft 365, Xero, your CRM and job systems',
      'Human approval steps wherever they matter',
    ],
  },
  {
    slug: 'dashboards',
    core: true,
    title: 'Dashboards & Reporting',
    icon: 'M3 3v18h18M7 15l4-4 3 3 6-7',
    summary: 'One live view of your business, pulled from every system, with AI that explains the numbers.',
    points: [
      'Live KPIs from finance, sales, operations and service data',
      'Plain-English summaries and alerts when something changes',
      'Secure access for the right people, on any device',
    ],
  },
  {
    slug: 'apps',
    core: true,
    title: 'Custom AI Apps',
    icon: 'M4 4h16v16H4zM4 9h16M9 20V9',
    summary: 'Purpose-built tools for the way your team works, when off-the-shelf software won’t do.',
    points: [
      'Internal tools, client portals and mobile-friendly web apps',
      'AI features built in: search, summaries, forms that fill themselves',
      'Designed, built, hosted and supported by us',
    ],
  },
  {
    slug: 'assistants',
    title: 'AI Assistants & Agents',
    icon: 'M12 8V4H8M8 14h.01M16 14h.01M5 10h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z',
    summary: 'A private assistant that knows your products, policies and processes.',
    points: [
      'Trained on your own documents and knowledge base',
      'For staff help desks or customer-facing chat',
      'Your data stays private and under your control',
    ],
  },
  {
    slug: 'integrations',
    title: 'Systems Integration',
    icon: 'M8 7h8M8 17h8M4 12h4M16 12h4M8 7a4 4 0 0 0 0 10M16 7a4 4 0 0 1 0 10',
    summary: 'Make your existing software talk to each other, with AI filling the gaps.',
    points: [
      'APIs, databases and legacy systems connected securely',
      'No more double-handling between apps',
      'Built on the IT foundations we already manage',
    ],
  },
  {
    slug: 'security-support',
    title: 'Security, Hosting & Support',
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
    summary: 'Every solution is built secure, monitored and looked after for the long term.',
    points: [
      'Privacy Act 2020-aware design and an AI use policy for your team',
      'Hosting, monitoring and updates handled for you',
      'Local support from real people in Christchurch',
    ],
  },
];

export const INDUSTRIES = [
  'Construction & trades',
  'Professional services',
  'Healthcare',
  'Manufacturing',
  'Retail & hospitality',
  'Property',
  'Not-for-profit',
];

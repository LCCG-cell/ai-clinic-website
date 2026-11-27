// Case studies shown on /case-studies/.
//
// ⚠️ These are ILLUSTRATIVE EXAMPLES, not real clients. While any has `example: true`,
// the page shows a short note under the heading saying so. Replace each one with a
// real project (with the client's permission) and set `example: false`.
//
// `services` must match slugs in src/data/services.ts.
export const CASE_STUDIES = [
  {
    slug: 'electrical-job-sheets',
    example: true,
    client: 'Commercial electrical contractor',
    location: 'Christchurch',
    industry: 'Construction & trades',
    size: '25 staff',
    title: 'From paper job sheets to invoices in minutes',
    summary: 'An AI automation that reads technicians’ job notes and photos, then drafts invoices in Xero.',
    challenge:
      'Technicians filled in paper or photographed job sheets, and the office manager spent two days a week re-typing them into Xero. Invoices went out late and small items were often missed.',
    solution:
      'We built an automation that collects job sheets from a shared mailbox and the team’s phones. It reads the handwriting and photos, matches materials to the price list, and drafts the invoice in Xero. The office manager reviews and approves each one with a single click.',
    results: [
      { value: '14 hrs', label: 'admin saved per week' },
      { value: '4 days', label: 'faster invoicing' },
      { value: '6%', label: 'more billable items captured' },
    ],
    services: ['automations', 'integrations'],
    tools: ['Microsoft 365', 'Xero', 'Claude'],
  },
  {
    slug: 'accounting-client-inbox',
    example: true,
    client: 'Chartered accounting practice',
    location: 'Canterbury',
    industry: 'Professional services',
    size: '12 staff',
    title: 'An inbox that sorts itself before tax season',
    summary: 'AI triage for a shared client inbox: sorting, filing documents and drafting replies for review.',
    challenge:
      'Hundreds of client emails a week arrived in one shared inbox. Bank statements, receipts and IRD letters had to be read, renamed and filed by hand, and urgent questions got buried.',
    solution:
      'An AI assistant now reads every incoming email. It recognises document types, files attachments into the right client folder in SharePoint, and flags anything urgent. For common questions it drafts a reply that an accountant checks before sending. Sensitive data never leaves the firm’s Microsoft 365 tenancy.',
    results: [
      { value: '70%', label: 'of emails handled automatically' },
      { value: '<2 hrs', label: 'response time for urgent requests' },
      { value: '0', label: 'documents filed in the wrong place' },
    ],
    services: ['automations', 'assistants', 'security-support'],
    tools: ['Microsoft 365', 'SharePoint', 'Azure OpenAI'],
  },
  {
    slug: 'manufacturing-dashboard',
    example: true,
    client: 'Food manufacturer',
    location: 'South Canterbury',
    industry: 'Manufacturing',
    size: '60 staff',
    title: 'One live dashboard instead of five spreadsheets',
    summary: 'A live operations dashboard that combines production, stock and sales, with AI-written daily summaries.',
    challenge:
      'Production, stock and sales figures lived in separate systems and spreadsheets. Monday management meetings started with an hour of arguing over which numbers were right.',
    solution:
      'We connected the production system, stock database and Xero into a single dashboard. Each morning, AI writes a short plain-English summary of yesterday’s output, waste and orders. It sends alerts when stock runs low or waste goes above target.',
    results: [
      { value: '1 hr', label: 'saved in every management meeting' },
      { value: '18%', label: 'less waste in the first quarter' },
      { value: 'Daily', label: 'insights instead of monthly' },
    ],
    services: ['dashboards', 'integrations'],
    tools: ['Power BI', 'Xero', 'SQL Server'],
  },
  {
    slug: 'property-tenant-portal',
    example: true,
    client: 'Residential property manager',
    location: 'Christchurch',
    industry: 'Property',
    size: '400+ properties',
    title: 'A tenant portal that triages maintenance requests',
    summary: 'A custom web app where tenants report issues and AI sorts, prioritises and assigns them to trades.',
    challenge:
      'Maintenance requests came in by phone, text and email. Property managers spent hours working out what was urgent, chasing photos and booking tradespeople.',
    solution:
      'We built a mobile-friendly tenant portal. Tenants describe the problem and upload photos. AI identifies the issue and urgency, then suggests the right trade. Property managers approve the job in one tap, and tenants get automatic updates.',
    results: [
      { value: '60%', label: 'fewer maintenance phone calls' },
      { value: 'Same day', label: 'urgent issues assigned' },
      { value: '4.7 / 5', label: 'tenant satisfaction score' },
    ],
    services: ['apps', 'automations'],
    tools: ['Custom web app', 'Claude', 'Microsoft 365'],
  },
  {
    slug: 'clinic-staff-assistant',
    example: true,
    client: 'Multi-site allied health clinic',
    location: 'Canterbury',
    industry: 'Healthcare',
    size: '3 clinics, 40 staff',
    title: 'A private assistant for policies and procedures',
    summary: 'A secure internal AI assistant that answers staff questions from the clinic’s own policy library.',
    challenge:
      'New staff struggled to find the right policy or procedure across hundreds of documents. Senior staff were constantly interrupted with the same questions.',
    solution:
      'We built a private AI assistant inside Microsoft Teams. It is trained only on the clinic’s approved policies and procedures and links to the source document for every answer. Patient information is excluded by design, and every answer is logged for review.',
    results: [
      { value: '35%', label: 'faster onboarding for new staff' },
      { value: '300+', label: 'questions answered per month' },
      { value: '100%', label: 'answers linked to a source policy' },
    ],
    services: ['assistants', 'security-support'],
    tools: ['Microsoft Teams', 'SharePoint', 'Claude'],
  },
];

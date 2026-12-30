// ─────────────────────────────────────────────────────────────
//  All copy lives here (source: rest-automation.com).
//  Plain strings render in the base colour,
//  { accent: '...' } renders in Deep Azure.
//  Each array item inside `lines` is one visual line.
// ─────────────────────────────────────────────────────────────

export const brand = {
  name: 'REST',
  legal: 'REST Solutions',
  email: 'info@rest-automation.com',
  phone: '+233 55 234 7076',
  phoneHref: 'tel:+233552347076',
  location: 'Accra · Ghana',
  site: 'https://rest-automation.com',
};

export const nav = [
  { label: 'Business', to: '/business' },
  { label: 'Company', to: '/company' },
  { label: 'Case Studies', to: '/case-studies' },
  {
    label: 'Products',
    children: [
      {
        label: 'HAS',
        name: 'Hotel Accountability System',
        blurb: 'Front desk, face room keys and a ledger nobody can rewrite.',
        to: '/products/has',
      },
      {
        label: 'GSOMI',
        name: 'Guard & Security Operations Management Infrastructure',
        blurb: 'Guards, biometric attendance, access control and alarms in one platform.',
        to: '/products/gsomi',
      },
    ],
  },
];

export const navCta = { label: 'Get in Touch', to: '/contact' };

export const hero = {
  eyebrow: ['Based in Accra', 'Deploying across Ghana'],
  title: 'Meet REST',
  scrollHint: 'Scroll down',
  lines: [
    ['REST designs and installs industrial'],
    ['automation, IoT monitoring, fleet'],
    ['tracking, and intelligent security'],
    ['systems across Ghana—with long-term'],
    ['support from ', { accent: 'our team in Accra.' }],
  ],
};

export const statements = [
  {
    align: 'a',
    lines: [
      [{ accent: 'See every asset.' }, ' Stop every'],
      ['surprise. Live telemetry on every'],
      ['critical asset—alerts fire before'],
      ['failure becomes loss.'],
    ],
  },
  {
    align: 'a',
    lines: [['Stop revenue leaking.'], [{ accent: 'Scale without adding headcount.' }]],
  },
  {
    align: 'b',
    lines: [['Industrial IoT, fleet, and security'], ['in ', { accent: 'one live view' }, '.']],
  },
  {
    align: 'b',
    lines: [['Stop guessing. ', { accent: 'Start seeing' }, '.']],
  },
];

export const howItWorks = {
  eyebrow: 'For business — how we deploy',
  title: ['Field reality ', { accent: 'comes first.' }],
  steps: [
    {
      id: 'map',
      title: '01. Map the operation',
      body: 'We walk the site with your team and map every asset, decision, and repetitive task — the things that quietly cost hours or put uptime at risk.',
      checks: ['Site walk & asset inventory', 'Downtime & risk audit', 'Priority workflow shortlist'],
    },
    {
      id: 'design',
      title: '02. Design the control layer',
      body: 'We specify the exact sensors, controllers, dashboards, and alert logic that fit your process — no generic package, no guesswork.',
      checks: ['Sensor & controller spec', 'Alert & automation logic', 'Dashboard & access model'],
    },
    {
      id: 'deploy',
      title: '03. Deploy in stages',
      body: 'We pilot the highest-value workflow first, prove it in the field, then scale with documented standards and hands-on training.',
      checks: ['Pilot the top workflow', 'Documented rollout standards', 'On-site team training'],
    },
    {
      id: 'improve',
      title: '04. Improve with data',
      body: 'Once live, telemetry and exceptions become a feedback loop — we tune thresholds, add automations, and keep the system earning its place.',
      checks: ['Telemetry review cadence', 'Threshold & rule tuning', 'Ongoing support & SLAs'],
    },
  ],
};

export const footer = {
  tagline: ['Automation, IoT, and intelligent security for ', { accent: 'connected operations across Ghana.' }],
  cta: 'Book an operations audit',
  ctaTo: '/contact',
  rights: `© ${new Date().getFullYear()} ${brand.legal}`,
  privacy: { label: 'Privacy policy', href: `${brand.site}/privacy` },
  productsPhone: '057 659 4105',
  office: 'GA 3741486, Suya Street, East-Legon, Accra',
  contacts: [
    { label: brand.email, href: `mailto:${brand.email}` },
    { label: brand.phone, href: brand.phoneHref },
    { label: brand.location },
  ],
};

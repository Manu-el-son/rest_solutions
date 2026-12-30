// Content for the Business, Company, Case Studies and Get in Touch tabs.
// Source: rest-automation.com (home, /about, /case-studies, /contact).

export const business = {
  eyebrow: 'For business',
  title: 'See every asset. Stop every surprise.',
  intro:
    'REST designs and installs industrial automation, IoT monitoring, fleet tracking, and intelligent security systems across Ghana — with long-term support from our team in Accra.',
  note: 'Based in Accra · deploying and supporting systems across Ghana',
  ctas: [
    { label: 'Book an operations audit', to: '/contact', primary: true },
    { label: 'See how it works', href: '#deploy' },
  ],
  domains: [
    { n: '01', title: 'Industrial IoT', sub: 'Telemetry & control' },
    { n: '02', title: 'Fleet management', sub: 'Location & maintenance' },
    { n: '03', title: 'Intelligent security', sub: 'Detection, access & response' },
    { n: '04', title: 'Systems consultancy', sub: 'Audit, design & delivery' },
  ],
  value: {
    title: 'Stop revenue leaking. Scale without adding headcount.',
    cards: [
      {
        kicker: 'Revenue protection',
        title: 'Catch equipment failure before it becomes lost days, spoilt stock, or a missed SLA.',
        stats: [
          ['Real-time', 'Telemetry on every critical asset'],
          ['0 surprises', 'Alerts fire before failure becomes loss'],
        ],
      },
      {
        kicker: 'Operational scale',
        title: 'Automate the manual checks and reporting that tie your output to headcount.',
        stats: [
          ['10×', 'Output on the same team'],
          ['1 app', 'Across sites, fleet & security'],
        ],
      },
    ],
    tiles: [
      ['Industrial IoT', '24/7', 'Asset monitoring'],
      ['Fleet', 'Live', 'Location & maintenance'],
      ['Intelligent security', '24/7', 'Detection, access & response'],
      ['Consultancy', 'End-to-end', 'Audit to support'],
    ],
  },
  platform: {
    eyebrow: 'The platform',
    title: 'Your operation, one live view.',
    intro:
      'This is what REST looks like day to day — live telemetry, security, and alerts from every site, asset, and vehicle in one place.',
    kpis: [
      ['Assets online', '128/131', 'Across 6 sites'],
      ['Security events · today', '30', '28 resolved automatically'],
      ['Open alerts', '3', '1 needs attention'],
      ['Fleet active', '46/52', 'Vehicles reporting'],
    ],
    readiness: ['Security readiness', '86%', 'Coverage online', 'Access, intrusion, and alert paths available'],
    assets: [
      ['Cold room 2', 'Online', '-18.2 °C'],
      ['Generator A', 'Warning', 'Fuel 22%'],
      ['Borehole pump', 'Online', '2.4 bar'],
      ['Grid supply', 'Online', '231 V'],
      ['Inverter 1', 'Online', '94% eff.'],
      ['Inverter 2', 'Online', '92% eff.'],
      ['Cold room 1', 'Online', '-19.4 °C'],
      ['Fleet vehicle FL-04', 'Idle', 'En route'],
      ['Water tank', 'Online', '78% full'],
      ['Compressor B', 'Warning', 'Temp 74 °C'],
      ['Site router', 'Online', '-63 dBm'],
      ['Access controller', 'Online', '8 users'],
    ],
    footnote: '6 sites · 128 assets · updated 12 s ago',
  },
  compare: {
    eyebrow: 'The operating difference',
    title: 'With REST, or without it',
    intro: 'See what actually changes.',
    rows: [
      ['Equipment visibility', 'Manual checks and spot inspections', 'Live telemetry on every critical asset'],
      ['Downtime', "You find out when it's already down", 'Alerts fire before failure becomes loss'],
      ['Maintenance', 'Reactive — you fix it when it breaks', 'Scheduled from real condition data'],
      ['Scaling output', 'More volume means more headcount', 'Automated workflows scale the team'],
      ['Security response', 'Disconnected alarms and delayed escalation', 'Unified detection, access, and response workflows'],
      ['Monitoring', 'Fragmented across vendors and tools', 'One app across sites, assets, and fleet'],
    ],
    inHouse: {
      title: 'When running it in-house makes sense',
      items: [
        'You already have engineers monitoring and maintaining every asset',
        'Your operation is single-site and rarely changes',
        "You're set up to own each vendor, tool, and integration yourself",
      ],
    },
    withRest: {
      title: 'Why operators bring in REST',
      items: [
        'Live telemetry and alerts across every site, asset, and vehicle',
        'Automation that grows output without growing the payroll',
        'Intelligent security that detects, verifies, and escalates threats',
        'Installed, documented, trained, and supported long-term',
      ],
    },
    closer: 'Stop guessing. Start seeing.',
  },
  deploy: {
    eyebrow: 'For business — how we deploy',
    title: 'Field reality comes first.',
    intro: 'Four stages from a rough brief to a system your team can run. Select a stage to see what actually happens on the ground.',
  },
  why: {
    eyebrow: 'Why REST',
    title: 'Built to be accountable.',
    intro: 'Anyone can install hardware. The difference is what you can hold us to — before, during, and long after the deployment.',
    items: [
      ['A written scope before any work', 'Every engagement starts on paper: the hardware, the control logic, the deployment stages, and the cost range — agreed before anything is installed.'],
      ['Piloted first, then scaled', 'We prove the highest-value workflow in the field before rolling out further, so you commit to results — not promises.'],
      ['A handover you can actually run', 'Your team gets operating documentation, training, and clear ownership. No black boxes, no dependence on whoever installed it.'],
      ['Support that outlasts the install', 'Telemetry reviews, threshold tuning, and a named contact after go-live. The system keeps earning its place — and we stay accountable for it.'],
    ],
  },
  faq: {
    eyebrow: 'Questions',
    title: 'Asked before every project.',
    intro: 'The practical questions operators raise in the first conversation — answered straight.',
    items: [
      ['Do you only work in Accra?', "We're based in Accra and deploy across Ghana. Remote sites are normal for us — most of what we build is designed to be monitored and supported from anywhere."],
      ['Can you work with equipment we already have?', "Usually, yes. The audit maps what's already on site — meters, pumps, generators, trackers, routers — and we design the control layer around what's worth keeping."],
      ['How does an operations audit relate to a final quote?', 'The audit turns your priorities, site conditions, and existing systems into a clear starting scope. A site survey then turns that scope into a written, itemised proposal — that document is the quote.'],
      ['What happens after installation?', 'Handover documentation, on-site training, and a support arrangement defined in your proposal. After go-live we review the telemetry with you and tune thresholds and automations.'],
      ['How long does a deployment take?', 'It depends on scope, but the staged approach means you see the first working workflow quickly — we pilot the most valuable piece first rather than making you wait for a big-bang launch.'],
    ],
  },
  cta: {
    eyebrow: 'For business',
    title: 'Bring us a site, a fleet, or an operation.',
    intro: "Book an operations audit — we'll map where revenue is leaking today and where automation can scale you tomorrow.",
    button: { label: 'Book an operations audit', to: '/contact' },
  },
};

export const company = {
  eyebrow: 'About REST',
  title: "The control layer behind Ghana's businesses and homes.",
  intro:
    'REST designs, installs, and supports automation, IoT, and energy systems — so the people running sites, fleets, and households can see what matters and act before problems become losses.',
  ctas: [
    { label: 'Start a conversation', to: '/contact', primary: true },
    { label: 'Read our thinking', to: '/case-studies' },
  ],
  facts: [
    ['Based in', 'Accra, Ghana'],
    ['Deploying', 'Across Ghana — sites, fleets & homes'],
    ['Working across', 'Industrial IoT · Fleet · Solar · Smart home'],
    ['Engagement', 'First audit to long-term support'],
  ],
  principles: {
    eyebrow: 'How we work',
    title: "Opinions we'll defend on site.",
    intro: "These aren't values on a poster — they're the rules our scopes, deployments, and handovers are written to.",
    items: [
      ['Field reality comes first', "We design from what's actually on site — the loads, the network, the people, the outages — not from a catalogue. If a plan doesn't survive contact with the field, it wasn't a plan."],
      ['Everything on paper', "Scope, control logic, deployment stages, cost ranges, handover documents. If it isn't written down, you can't hold us to it — so we write it down."],
      ['Systems you can run without us', "Training and documentation come with every deployment. We'd rather earn the support contract than trap you into it."],
      ['Honest numbers', "Configurator estimates are labelled as guidance. Scenario studies are labelled as scenarios. When we have field data, we show it; when we don't, we say so."],
    ],
  },
  method: {
    eyebrow: 'The method',
    items: [
      ['Map the operation', 'Site walk, asset inventory, downtime and risk audit.'],
      ['Design the control layer', 'Sensors, controllers, dashboards, and alert logic that fit the process.'],
      ['Deploy in stages', 'Pilot the highest-value workflow, then scale with documented standards.'],
      ['Improve with data', 'Telemetry reviews, threshold tuning, and support after go-live.'],
    ],
  },
  cta: {
    eyebrow: 'Work with REST',
    title: 'Bring us the problem, not the spec.',
    intro: "A bill, a route, a floor plan, or a control headache — we'll turn it into a written scope and a staged plan.",
    button: { label: 'Contact us', to: '/contact' },
  },
};

export const caseStudies = {
  eyebrow: 'REST · Accra',
  title: 'Case Studies',
  intro:
    'Blog-style looks at the design and implementation scenarios we cover — from solar versus diesel decisions to whole-home automation packages.',
  featured: {
    title: 'How to choose between Solar and a Diesel Generator',
    excerpt:
      'Key design choices and calculations that help you decide between solar backup and a diesel generator — then how REST helps you make the right call.',
    date: '1 Jul 2026',
    read: '12 min read',
    tags: ['Solar', 'Design', 'Calculations'],
    href: 'https://rest-automation.com/case-studies/solar-vs-diesel-generator',
    art: 'solar',
  },
  items: [
    { title: 'Three-bedroom backup scenario', tags: ['Solar', 'Residential', 'Scenario'], href: 'https://rest-automation.com/case-studies/three-bedroom-backup', art: 'panels' },
    { title: 'Apartment automation scenario', tags: ['Smart home', 'Residential', 'Scenario'], href: 'https://rest-automation.com/case-studies/apartment-automation', art: 'home' },
    { title: 'Hybrid estate home scenario', tags: ['Solar', 'Smart home', 'Scenario'], href: 'https://rest-automation.com/case-studies/hybrid-estate-home', art: 'hybrid' },
  ],
};

export const contact = {
  eyebrow: 'Get in touch',
  title: "Let's scope your operation.",
  intro:
    "Tell us what needs monitoring, control, or backup — and we'll respond with the next practical step: a discovery call, a site audit, or a configurator review.",
  methods: [
    { kind: 'Email', value: 'info@rest-automation.com', href: 'mailto:info@rest-automation.com' },
    { kind: 'Call', value: '+233 55 234 7076', href: 'tel:+233552347076' },
    {
      kind: 'WhatsApp',
      value: 'Message us directly',
      href: "https://wa.me/233552347076?text=Hello%20REST%20%E2%80%94%20I'd%20like%20to%20scope%20a%20project.",
    },
    { kind: 'Products line', value: '057 659 4105', href: 'tel:+233576594105' },
    { kind: 'Head office', value: 'GA 3741486, Suya Street, East-Legon, Accra' },
  ],
  helps: {
    title: 'Helps us respond faster',
    items: [
      'Site type, location, and how many sites',
      'The assets or loads that matter most',
      "Whether it's a new build or a retrofit",
      "Any timeline or budget you're working to",
    ],
  },
  form: {
    eyebrow: 'Project note',
    title: 'Send the details once.',
    topics: ['Industrial IoT', 'Home Automation', 'Consultancy', 'Fleet Management', 'HAS · Hotel Accountability System', 'GSOMI · Guard & Security Operations', 'General inquiry'],
    consent: 'I agree that REST can contact me about this message.',
    submit: 'Send message',
  },
};

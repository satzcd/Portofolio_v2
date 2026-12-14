export const PORTRAIT_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrDwZ1wwHc98e_S_cNHm2kb05heoIEanbHq42aPnaVGJ_MXK_pKfaL9Ul2XskHjCOxewJ0cIQZ_s0kHK9i95jVvHRIgqGvzxm-gh_AGwItbwFEhJ6cwzCLEvdkWjp1VutpBfv_eE62Ui53uMlk6I1tjkLGkClaeB4Vj-NK8i6Y2Inf88K94lFmXNyuHcsrHNoL1Wc9Lx_4iAVO9D23EbpmDCGWTrNZmulQqImgiNt7BDb1by9pjtc9r_Tw';

export interface HighlightItem {
  title: string;
  description: string;
  icon: 'api' | 'storage' | 'deployed_code';
}

export const HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'Contract-First REST APIs',
    description:
      'Versioned endpoints with strict request validation, consistent JSON error envelopes, and token-based authentication.',
    icon: 'api',
  },
  {
    title: 'Relational & Document Data',
    description:
      'Normalized schemas in PostgreSQL and MySQL alongside flexible document models in MongoDB for fast read paths.',
    icon: 'storage',
  },
  {
    title: 'Containerized Delivery',
    description:
      'Isolated multi-service stacks orchestrated with Docker Compose and clean Git branching workflows.',
    icon: 'deployed_code',
  },
];

export interface OrderRecord {
  id: string;
  channel: string;
  state: 'Settled' | 'Fulfilled' | 'Awaiting Sync';
  total: string;
  serviceEndpoint: string;
  webhookLatency: string;
}

export const ECOMMERCE_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-8492',
    channel: 'B2B Portal',
    state: 'Settled',
    total: 'Rp 4.250.000',
    serviceEndpoint: 'POST /api/v1/orders/8492/settle',
    webhookLatency: '42 ms',
  },
  {
    id: 'ORD-8491',
    channel: 'Web Store',
    state: 'Fulfilled',
    total: 'Rp 1.890.000',
    serviceEndpoint: 'PATCH /api/v1/orders/8491/dispatch',
    webhookLatency: '38 ms',
  },
  {
    id: 'ORD-8490',
    channel: 'Mobile API',
    state: 'Awaiting Sync',
    total: 'Rp 945.000',
    serviceEndpoint: 'POST /api/v1/webhooks/payment-retry',
    webhookLatency: '115 ms',
  },
];

export interface MovieItem {
  id: string;
  meta: string;
  title: string;
  genre: string;
  rating: string;
  defaultSaved: boolean;
}

export const CINEVAULT_MOVIES: MovieItem[] = [
  {
    id: 'orbital-drift',
    meta: '2024 · SCI-FI',
    title: 'Orbital Drift',
    genre: 'sci-fi',
    rating: '8.4',
    defaultSaved: true,
  },
  {
    id: 'signal-zero',
    meta: '2023 · THRILLER',
    title: 'Signal Zero',
    genre: 'thriller',
    rating: '7.9',
    defaultSaved: true,
  },
  {
    id: 'meridian',
    meta: '2022 · DRAMA',
    title: 'Meridian',
    genre: 'drama',
    rating: '8.1',
    defaultSaved: false,
  },
];

export interface StackCategory {
  label: string;
  items: string[];
}

export const TECH_STACK: StackCategory[] = [
  {
    label: 'BACKEND & FRAMEWORKS',
    items: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'Python', 'Flask'],
  },
  {
    label: 'FRONTEND',
    items: ['React', 'JavaScript'],
  },
  {
    label: 'DATABASES',
    items: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    label: 'DEVOPS & TOOLING',
    items: ['Docker Compose', 'Git'],
  },
];

export interface CapabilityItem {
  title: string;
  description: string;
  icon: 'dns' | 'sync_alt' | 'hub' | 'database' | 'layers' | 'terminal';
}

export const CAPABILITIES: CapabilityItem[] = [
  {
    title: 'Backend Development',
    description:
      'Maintainable server-side business logic, authentication guards, and background job queues built with Laravel, Express.js, and Flask.',
    icon: 'dns',
  },
  {
    title: 'REST API Integration',
    description:
      'Designing and consuming third-party payment, media, and identity APIs with idempotent retries and clear payload contracts.',
    icon: 'sync_alt',
  },
  {
    title: 'Microservices Architecture',
    description:
      'Decoupling domain boundaries into independent containerized services with explicit service contracts and isolated data stores.',
    icon: 'hub',
  },
  {
    title: 'Database Design',
    description:
      'Entity-relationship modeling, index tuning, migration safety, and query optimization across MySQL, PostgreSQL, and MongoDB.',
    icon: 'database',
  },
  {
    title: 'Full Stack Development',
    description:
      'Connecting backend APIs to responsive React and JavaScript interfaces with accessible states and clean client-side routing.',
    icon: 'layers',
  },
  {
    title: 'Automation',
    description:
      'Python and shell scripting for data synchronization, scheduled reporting jobs, and reproducible Docker Compose environments.',
    icon: 'terminal',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'Backend & REST API Engineering',
    stack: 'Laravel · Express.js · API Design',
  },
  {
    title: 'Database Administration & SQL',
    stack: 'PostgreSQL · MySQL · Schema Design',
  },
  {
    title: 'Containerized Web Deployment',
    stack: 'Docker Compose · Git Workflows',
  },
];

export const CONTACT_CHANNELS = [
  {
    label: 'Email',
    value: 'satria.armanda@dev.id',
    href: 'mailto:satria.armanda@dev.id',
    external: false,
  },
  {
    label: 'GitHub',
    value: 'github.com/satriaarmanda',
    href: 'https://github.com/satriaarmanda',
    external: true,
  },
  {
    label: 'WhatsApp',
    value: '+62 812-0000-0000',
    href: 'https://wa.me/6281200000000',
    external: true,
  },
];

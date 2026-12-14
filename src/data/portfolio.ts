export interface OrderRecord {
  id: string;
  channel: string;
  stateKey: 'settled' | 'fulfilled' | 'awaitingSync';
  total: string;
  serviceEndpoint: string;
  webhookLatency: string;
}

export const ECOMMERCE_ORDERS: OrderRecord[] = [
  {
    id: 'ORD-8492',
    channel: 'B2B Portal',
    stateKey: 'settled',
    total: 'Rp 4.250.000',
    serviceEndpoint: 'POST /api/v1/orders/8492/settle',
    webhookLatency: '42 ms',
  },
  {
    id: 'ORD-8491',
    channel: 'Web Store',
    stateKey: 'fulfilled',
    total: 'Rp 1.890.000',
    serviceEndpoint: 'PATCH /api/v1/orders/8491/dispatch',
    webhookLatency: '38 ms',
  },
  {
    id: 'ORD-8490',
    channel: 'Mobile API',
    stateKey: 'awaitingSync',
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

export const TECH_STACK_ITEMS = {
  backend: ['PHP', 'Laravel', 'Node.js', 'Express.js', 'Python', 'Flask'],
  frontend: ['React', 'JavaScript'],
  databases: ['MySQL', 'PostgreSQL', 'MongoDB'],
  devops: ['Docker Compose', 'Git'],
};

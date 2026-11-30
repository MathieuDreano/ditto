/**
 * Synthetic, deterministic sample datasets. They exercise what makes real-world JSON hard to read:
 * nested objects, localized maps, arrays of objects, sparse fields, dictionaries with dynamic keys,
 * NDJSON and documents where the rows are not at the root.
 */

export type SampleId = 'products' | 'orders' | 'api' | 'events';

export interface SampleInfo {
  id: SampleId;
  name: string;
  description: string;
  rows: string;
}

export const SAMPLES: readonly SampleInfo[] = [
  {
    id: 'products',
    name: 'Product catalog',
    description: 'Localized names, variants, sparse attributes, stock per store',
    rows: '2,000 products',
  },
  {
    id: 'orders',
    name: 'Orders (NDJSON)',
    description: 'One order per line, with customers, items and optional tracking',
    rows: '5,000 orders',
  },
  {
    id: 'api',
    name: 'API response',
    description: 'Rows nested under data.users, with a second list to pick from',
    rows: '300 users',
  },
  {
    id: 'events',
    name: 'Large log',
    description: 'Stress test: service logs with errors and contexts',
    rows: '100,000 events',
  },
];

/** Small fast seeded PRNG (mulberry32). */
function random(seed: number) {
  let state = seed >>> 0;
  const next = () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const int = (min: number, max: number) => min + Math.floor(next() * (max - min + 1));
  const pick = <T>(items: readonly T[]): T => items[Math.floor(next() * items.length)] as T;
  const chance = (p: number) => next() < p;
  const some = <T>(items: readonly T[], min: number, max: number): T[] => {
    const count = int(min, Math.min(max, items.length));
    const pool = [...items];
    const out: T[] = [];
    for (let i = 0; i < count; i += 1)
      out.push(pool.splice(Math.floor(next() * pool.length), 1)[0] as T);
    return out;
  };
  const money = (min: number, max: number) => Math.round((min + next() * (max - min)) * 100) / 100;
  const date = (from: number, to: number) => new Date(from + next() * (to - from)).toISOString();
  return { next, int, pick, chance, some, money, date };
}

const pad = (n: number, size: number) => String(n).padStart(size, '0');
const DAY = 86_400_000;
const START = Date.UTC(2023, 0, 1);
const END = Date.UTC(2025, 11, 31);

const FIRST = [
  'Ada',
  'Alan',
  'Grace',
  'Linus',
  'Margaret',
  'Ken',
  'Barbara',
  'Dennis',
  'Frances',
  'Tim',
  'Hedy',
  'Edsger',
  'Radia',
  'Guido',
  'Katherine',
  'John',
  'Sophie',
  'Yukihiro',
  'Anita',
  'Bjarne',
  'Lea',
  'Noor',
  'Mateo',
  'Inès',
  'Kofi',
];
const LAST = [
  'Lovelace',
  'Turing',
  'Hopper',
  'Torvalds',
  'Hamilton',
  'Thompson',
  'Liskov',
  'Ritchie',
  'Allen',
  'Berners-Lee',
  'Lamarr',
  'Dijkstra',
  'Perlman',
  'van Rossum',
  'Johnson',
  'McCarthy',
  'Wilson',
  'Matsumoto',
  'Borg',
  'Stroustrup',
  'Martin',
  'Haddad',
  'García',
  'Moreau',
  'Mensah',
];
const COUNTRIES = ['FR', 'DE', 'ES', 'IT', 'BE', 'NL', 'GB', 'US', 'CA', 'PT', 'PL', 'SE'];
const CITIES: Record<string, string[]> = {
  FR: ['Lille', 'Paris', 'Lyon', 'Nantes'],
  DE: ['Berlin', 'Hamburg', 'Köln'],
  ES: ['Madrid', 'Valencia', 'Sevilla'],
  IT: ['Milano', 'Torino', 'Roma'],
  BE: ['Bruxelles', 'Gent'],
  NL: ['Amsterdam', 'Utrecht'],
  GB: ['London', 'Leeds', 'Bristol'],
  US: ['Austin', 'Portland', 'Boston'],
  CA: ['Montréal', 'Toronto'],
  PT: ['Lisboa', 'Porto'],
  PL: ['Warszawa', 'Kraków'],
  SE: ['Stockholm', 'Malmö'],
};

/* ------------------------------------------------------------------ */
/* Products                                                            */
/* ------------------------------------------------------------------ */

const BRANDS = ['Northpeak', 'Aquila', 'Breeze', 'Terra', 'Volt', 'Kestrel', 'Lumen'];
const CATALOG: { path: string[]; items: { en: string; fr: string; de: string; es: string }[] }[] = [
  {
    path: ['Sports', 'Running', 'Shoes'],
    items: [
      {
        en: 'Trail running shoe',
        fr: 'Chaussure de trail',
        de: 'Trailschuh',
        es: 'Zapatilla de trail',
      },
      {
        en: 'Road running shoe',
        fr: 'Chaussure de running',
        de: 'Laufschuh',
        es: 'Zapatilla de running',
      },
    ],
  },
  {
    path: ['Sports', 'Running', 'Clothing'],
    items: [
      {
        en: 'Running T-shirt',
        fr: 'T-shirt de running',
        de: 'Laufshirt',
        es: 'Camiseta de running',
      },
      {
        en: 'Windproof jacket',
        fr: 'Veste coupe-vent',
        de: 'Windjacke',
        es: 'Chaqueta cortavientos',
      },
    ],
  },
  {
    path: ['Outdoor', 'Hiking', 'Backpacks'],
    items: [
      {
        en: 'Hiking backpack 20L',
        fr: 'Sac à dos randonnée 20L',
        de: 'Wanderrucksack 20L',
        es: 'Mochila de senderismo 20L',
      },
      {
        en: 'Trekking backpack 50L',
        fr: 'Sac à dos trek 50L',
        de: 'Trekkingrucksack 50L',
        es: 'Mochila de trekking 50L',
      },
    ],
  },
  {
    path: ['Outdoor', 'Camping', 'Tents'],
    items: [
      {
        en: 'Pop-up tent 2 people',
        fr: 'Tente instantanée 2 places',
        de: 'Wurfzelt 2 Personen',
        es: 'Tienda instantánea 2 plazas',
      },
    ],
  },
  {
    path: ['Water', 'Swimming', 'Goggles'],
    items: [
      {
        en: 'Swimming goggles',
        fr: 'Lunettes de natation',
        de: 'Schwimmbrille',
        es: 'Gafas de natación',
      },
    ],
  },
  {
    path: ['Cycling', 'Accessories', 'Lights'],
    items: [
      {
        en: 'Rechargeable bike light',
        fr: 'Éclairage vélo rechargeable',
        de: 'Akku-Fahrradlicht',
        es: 'Luz recargable para bici',
      },
    ],
  },
];
const COLORS: [string, string][] = [
  ['Black', '#1f2328'],
  ['White', '#f6f8fa'],
  ['Navy', '#1b2a4a'],
  ['Red', '#cf222e'],
  ['Forest green', '#1a7f37'],
  ['Sky blue', '#54aeff'],
  ['Orange', '#fb8500'],
];
const SIZES: Record<string, string[]> = {
  Shoes: ['38', '39', '40', '41', '42', '43', '44', '45'],
  Clothing: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  default: ['One size'],
};
const ATTRIBUTES: [string, (r: ReturnType<typeof random>) => unknown][] = [
  ['weight_g', (r) => r.int(40, 2400)],
  [
    'material',
    (r) => r.pick(['Polyester', 'Mesh', 'Nylon', 'Merino wool', 'Aluminium', 'Silicone']),
  ],
  ['waterproof', (r) => r.chance(0.4)],
  ['recycled_pct', (r) => r.pick([0, 20, 30, 50, 100])],
  ['capacity_l', (r) => r.pick([10, 20, 30, 50])],
  ['lumens', (r) => r.pick([20, 50, 100, 300])],
  ['drop_mm', (r) => r.int(0, 12)],
  ['warranty_years', (r) => r.pick([1, 2, 5, 10])],
  ['origin', (r) => r.pick(['VN', 'CN', 'PT', 'BD', 'IN', 'TR'])],
  [
    'care',
    (r) => r.some(['machine wash 30°', 'do not tumble dry', 'do not iron', 'hand wash'], 1, 3),
  ],
];
const STORES = Array.from({ length: 40 }, (_, i) => `store-${pad(i + 1, 3)}`);

function products() {
  const r = random(42);
  return Array.from({ length: 2000 }, (_, i) => {
    const family = r.pick(CATALOG);
    const item = r.pick(family.items);
    const leaf = family.path.at(-1) ?? 'default';
    const id = `P-${pad(i + 1, 6)}`;
    const name: Record<string, string> = { en: item.en, fr: item.fr };
    if (r.chance(0.8)) name.de = item.de;
    if (r.chance(0.6)) name.es = item.es;
    const attributes: Record<string, unknown> = {};
    for (const [key, make] of r.some(ATTRIBUTES, 2, 6)) attributes[key] = make(r);
    const stockByStore: Record<string, number> = {};
    for (const store of r.some(STORES, 0, 12))
      stockByStore[store] = r.chance(0.2) ? 0 : r.int(1, 60);
    const price = r.money(5, 180);
    const product: Record<string, unknown> = {
      id,
      name,
      brand: r.pick(BRANDS),
      category: { id: `c-${family.path.join('-').toLowerCase()}`, path: family.path, name: leaf },
      price: {
        amount: price,
        currency: 'EUR',
        ...(r.chance(0.15) ? { was: Math.round(price * 1.25 * 100) / 100 } : {}),
      },
      rating: r.chance(0.85) ? Math.round((2.5 + r.next() * 2.5) * 10) / 10 : null,
      reviews: r.int(0, 2400),
      tags: r.some(['new', 'bestseller', 'eco-design', 'online only', 'limited', 'sale'], 0, 3),
      active: r.chance(0.92),
      createdAt: r.date(START, END),
      url: `https://shop.example.com/p/${id.toLowerCase()}`,
      variants: r.some(COLORS, 1, 3).flatMap(([color, hex]) =>
        r.some(SIZES[leaf] ?? (SIZES.default as string[]), 1, 4).map((size) => ({
          sku: `${id}-${color.slice(0, 2).toUpperCase()}-${size.replace(/\s/g, '')}`,
          color,
          hex,
          size,
          stock: r.int(0, 300),
          ean: String(3_600_000_000_000 + r.int(0, 999_999_999)),
        })),
      ),
      attributes,
      stockByStore,
    };
    if (r.chance(0.04)) product.discontinuedAt = r.date(START, END);
    return product;
  });
}

/* ------------------------------------------------------------------ */
/* Orders (NDJSON)                                                     */
/* ------------------------------------------------------------------ */

function orders() {
  const r = random(7);
  const catalog = products().slice(0, 300) as {
    id: string;
    name: { en: string };
    price: { amount: number };
  }[];
  const customers = Array.from({ length: 900 }, (_, i) => {
    const first = r.pick(FIRST);
    const last = r.pick(LAST);
    const country = r.pick(COUNTRIES);
    return {
      id: `C-${pad(i + 1, 5)}`,
      name: `${first} ${last}`,
      email:
        `${first}.${last}`.toLowerCase().replace(/[^a-z.]/g, '') +
        `@example.${country === 'US' ? 'com' : country.toLowerCase()}`,
      country,
      vip: r.chance(0.08),
    };
  });
  return Array.from({ length: 5000 }, (_, i) => {
    const customer = r.pick(customers);
    const created = START + r.next() * (END - START);
    const status = r.pick([
      'delivered',
      'delivered',
      'delivered',
      'shipped',
      'pending',
      'cancelled',
      'returned',
    ]);
    const items = r.some(catalog, 1, 5).map((product) => ({
      productId: product.id,
      name: product.name.en,
      qty: r.chance(0.8) ? 1 : r.int(2, 4),
      unitPrice: product.price.amount,
    }));
    const subtotal =
      Math.round(items.reduce((sum, item) => sum + item.qty * item.unitPrice, 0) * 100) / 100;
    const shipping = subtotal > 50 ? 0 : 4.99;
    const discount = r.chance(0.12) ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
    const order: Record<string, unknown> = {
      orderId: `O-${pad(i + 1, 6)}`,
      status,
      createdAt: new Date(created).toISOString(),
      channel: r.pick(['web', 'web', 'app', 'store']),
      customer: {
        ...customer,
        address: {
          city: r.pick(CITIES[customer.country] ?? ['Somewhere']),
          country: customer.country,
          zip: pad(r.int(1000, 99999), 5),
        },
      },
      items,
      totals: {
        subtotal,
        discount,
        shipping,
        total: Math.round((subtotal - discount + shipping) * 100) / 100,
        currency: 'EUR',
      },
      payment: r.chance(0.7)
        ? {
            method: 'card',
            brand: r.pick(['visa', 'mastercard', 'amex']),
            last4: pad(r.int(0, 9999), 4),
          }
        : { method: r.pick(['paypal', 'giftcard', 'bank transfer']) },
    };
    if (discount) order.coupon = r.pick(['SPRING10', 'WELCOME', 'VIP10']);
    if (status === 'shipped' || status === 'delivered') {
      const carrier = r.pick(['Colissimo', 'DHL', 'UPS', 'Chronopost']);
      const shippedAt = created + r.int(1, 3) * DAY;
      order.tracking = {
        carrier,
        number: `${carrier.slice(0, 2).toUpperCase()}${r.int(100_000_000, 999_999_999)}`,
        events: [
          { at: new Date(shippedAt).toISOString(), status: 'shipped' },
          ...(status === 'delivered'
            ? [{ at: new Date(shippedAt + r.int(1, 5) * DAY).toISOString(), status: 'delivered' }]
            : []),
        ],
      };
    }
    if (status === 'returned' || status === 'cancelled')
      order.reason = r.pick([
        'too small',
        'too large',
        'damaged',
        'changed my mind',
        'late delivery',
      ]);
    if (r.chance(0.05))
      order.notes = r.pick([
        'Leave at the door',
        'Gift — no invoice please',
        'Call before delivery',
      ]);
    return order;
  });
}

/* ------------------------------------------------------------------ */
/* API response                                                        */
/* ------------------------------------------------------------------ */

function api() {
  const r = random(2024);
  const teams = [
    'Platform',
    'Search',
    'Checkout',
    'Mobile',
    'Data',
    'Design',
    'Support',
    'Growth',
  ].map((name, i) => ({
    id: `team-${i + 1}`,
    name,
    lead: null as string | null,
    channels: r.some(
      ['#general', `#${name.toLowerCase()}`, '#incidents', '#random', '#releases'],
      1,
      3,
    ),
  }));
  const users = Array.from({ length: 300 }, (_, i) => {
    const first = r.pick(FIRST);
    const last = r.pick(LAST);
    const username =
      `${first}${last}`
        .toLowerCase()
        .replace(/[^a-z]/g, '')
        .slice(0, 12) +
      (i % 7);
    const team = r.pick(teams);
    if (!team.lead && r.chance(0.2)) team.lead = username;
    const user: Record<string, unknown> = {
      id: `u_${(0x10000 + i * 7919).toString(16)}`,
      username,
      profile: {
        firstName: first,
        lastName: last,
        avatar: `https://avatars.example.com/${username}.png`,
        bio: r.chance(0.4)
          ? r.pick(['Coffee first.', 'Building things.', 'Ask me about JSON.', ''])
          : null,
        ...(r.chance(0.5)
          ? { birthday: r.date(Date.UTC(1965, 0, 1), Date.UTC(2003, 0, 1)).slice(0, 10) }
          : {}),
      },
      roles: r.some(['viewer', 'editor', 'admin', 'billing', 'owner'], 1, 2),
      teamId: team.id,
      active: r.chance(0.9),
      settings: {
        theme: r.pick(['light', 'dark', 'auto']),
        language: r.pick(['en', 'fr', 'de', 'es']),
        notifications: { email: r.chance(0.7), push: r.chance(0.5), sms: r.chance(0.1) },
      },
      lastLoginAt: r.chance(0.85) ? r.date(Date.UTC(2025, 0, 1), END) : null,
      stats: { posts: r.int(0, 800), followers: r.int(0, 5000), following: r.int(0, 600) },
    };
    if (r.chance(0.15)) user.flags = { beta: true, ...(r.chance(0.3) ? { newEditor: true } : {}) };
    return user;
  });
  return {
    meta: {
      page: 1,
      perPage: 300,
      total: 300,
      generatedAt: '2025-06-01T12:00:00Z',
      version: '2.3.0',
    },
    links: { self: 'https://api.example.com/v2/users?page=1', next: null },
    data: { users, teams },
  };
}

/* ------------------------------------------------------------------ */
/* Events                                                              */
/* ------------------------------------------------------------------ */

function events() {
  const r = random(99);
  const services = ['api-gateway', 'search', 'checkout', 'catalog', 'auth', 'notifications'];
  const routes = [
    '/v1/products',
    '/v1/products/:id',
    '/v1/cart',
    '/v1/checkout',
    '/v1/login',
    '/v1/search',
    '/health',
  ];
  const errors = [
    { code: 'E_TIMEOUT', message: 'Upstream request timed out' },
    { code: 'E_DB', message: 'Connection pool exhausted' },
    { code: 'E_AUTH', message: 'Token expired' },
    { code: 'E_VALIDATION', message: 'Invalid payload' },
  ];
  let ts = Date.UTC(2025, 4, 1);
  return Array.from({ length: 100_000 }, (_, i) => {
    ts += r.int(1, 900);
    const level = r.next() < 0.7 ? 'info' : r.pick(['debug', 'warn', 'warn', 'error']);
    const status =
      level === 'error'
        ? r.pick([500, 502, 503, 401, 422])
        : r.pick([200, 200, 200, 201, 204, 304, 404]);
    const event: Record<string, unknown> = {
      id: i + 1,
      ts: new Date(ts).toISOString(),
      level,
      service: r.pick(services),
      host: `ip-10-0-${r.int(0, 9)}-${r.int(1, 254)}`,
      method: r.pick(['GET', 'GET', 'GET', 'POST', 'PUT', 'DELETE']),
      route: r.pick(routes),
      status,
      durationMs: level === 'error' ? r.int(800, 30_000) : r.int(2, 900),
      userId: r.chance(0.6) ? `u_${r.int(65536, 400000).toString(16)}` : null,
      ctx: {
        region: r.pick(['eu-west-1', 'eu-central-1', 'us-east-1']),
        version: r.pick(['1.41.0', '1.41.1', '1.42.0']),
      },
    };
    if (level === 'error') event.error = { ...r.pick(errors), retryable: r.chance(0.5) };
    if (r.chance(0.1)) event.tags = r.some(['canary', 'slow', 'cache-miss', 'retry', 'bot'], 1, 2);
    return event;
  });
}

/** Builds the document of a sample. Deterministic: the same id always gives the same data. */
export function generateSample(id: SampleId): { doc: unknown; format: 'json' | 'ndjson' } {
  switch (id) {
    case 'products':
      return { doc: products(), format: 'json' };
    case 'orders':
      return { doc: orders(), format: 'ndjson' };
    case 'api':
      return { doc: api(), format: 'json' };
    case 'events':
      return { doc: events(), format: 'json' };
  }
}

export function isSampleId(value: unknown): value is SampleId {
  return SAMPLES.some((sample) => sample.id === value);
}

// Machine detail data for the espresso-machine PDPs.
// Spec values are sensible defaults for the prototype — confirm against final
// product sheets before launch. Reviews are clearly-labeled demo content,
// matching the honest convention used on the coffee PDP.

export type MachineSpec = [label: string, value: string];

export interface MachineDetail {
  id: string;        // matches catalog id (mach-jl05 / mach-jl10)
  slug: string;      // url slug (jl05 / jl10)
  name: string;
  tagline: string;
  kicker: string;
  price: number;
  subMonthly: number;      // Club plan monthly (machine + coffee)
  rating: number;
  reviewCount: number;
  badge: string;
  gallery: { src: string; label: string; alt: string }[];
  highlights: string[];
  specs: MachineSpec[];
  inBox: string[];
  warranty: string;
  faq: { q: string; a: string }[];
  reviews: { title: string; copy: string }[];
}

const TABBY_NOTE = 'Pay in 4 · interest-free';

export const MACHINE_DETAILS: MachineDetail[] = [
  {
    id: 'mach-jl05',
    slug: 'jl05',
    name: 'JL05 Espresso Machine',
    tagline: 'Café-grade espresso, one button at a time.',
    kicker: 'Automatic bean-to-cup · compact',
    price: 2899,
    subMonthly: 506,
    rating: 4.9,
    reviewCount: 74,
    badge: 'HERO OFFER',
    gallery: [
      {
        src: 'https://www.bycypher.com/cdn/shop/files/JL05BWITHCYPHERLOGOANDCANNISTER.png?v=1775478687&width=1080',
        label: 'Machine',
        alt: 'JL05 bean-to-cup espresso machine by Cypher',
      },
      {
        src: 'https://www.bycypher.com/cdn/shop/files/JL05BWITHCYPHERLOGO1_1.png?width=900',
        label: 'Front',
        alt: 'JL05 espresso machine front view',
      },
    ],
    highlights: [
      'Integrated conical burr grinder — grind fresh for every shot',
      '15-bar pump for true café-strength crema',
      'One-touch programmable cups + automatic milk frothing',
      'Compact footprint — fits any kitchen counter',
    ],
    specs: [
      ['Type', 'Automatic bean-to-cup'],
      ['Pump pressure', '15 bar'],
      ['Grinder', 'Integrated conical burr'],
      ['Water tank', '1.5 L removable'],
      ['Milk', 'Automatic frother'],
      ['Presets', 'Programmable cup sizes'],
      ['Voltage', '220–240V · UAE plug'],
      ['Footprint', 'Compact countertop'],
    ],
    inBox: ['JL05 machine', 'Cypher bean canister', 'Quick-start guide', 'UAE warranty card'],
    warranty: 'UAE warranty + 48-hour service guarantee. Serviced locally in the UAE.',
    faq: [
      { q: 'Can I use my own beans?', a: 'Yes — the built-in burr grinder takes any whole bean. It pairs best with freshly roasted Cypher beans on a Club plan.' },
      { q: 'How does the Club plan work?', a: 'Get the machine on a monthly plan that bundles the hardware with fresh coffee delivered to you. The machine is yours after 12 months. Cancel anytime (see terms).' },
      { q: 'Is it serviced in the UAE?', a: 'Yes. Every machine includes a UAE warranty and a 48-hour service guarantee.' },
    ],
    reviews: [
      ['Barista mornings, zero effort', 'Grinds fresh and pulls a proper shot in under a minute. The crema genuinely looks like my café order.'],
      ['Smaller than I expected', 'Fits neatly under the cabinets and still feels solid. The one-touch milk is the part my family uses most.'],
      ['The Club plan sold me', 'Machine plus beans on one monthly bill made it easy to say yes. Haven’t run out of coffee once.'],
    ].map(([title, copy]) => ({ title, copy })),
  },
  {
    id: 'mach-jl10',
    slug: 'jl10',
    name: 'JL10 Pro Espresso Machine',
    tagline: 'Dual-boiler control for the serious home barista.',
    kicker: 'Dual boiler · touch display',
    price: 4999,
    subMonthly: 681,
    rating: 5.0,
    reviewCount: 49,
    badge: 'PRO SERIES',
    gallery: [
      {
        src: 'https://www.bycypher.com/cdn/shop/files/JL10WITHCYPHERLOGO.png?width=1080',
        label: 'Machine',
        alt: 'JL10 Pro dual-boiler espresso machine by Cypher',
      },
    ],
    highlights: [
      'Dual boiler — brew and steam at the same time, no waiting',
      '19-bar pro pump with PID temperature control for shot-to-shot consistency',
      'Smart touchscreen presets you can dial in and save',
      'Barista-grade steam wand for proper microfoam',
    ],
    specs: [
      ['Type', 'Automatic · dual boiler'],
      ['Pump pressure', '19 bar'],
      ['Temperature', 'PID controlled'],
      ['Display', 'Smart touchscreen'],
      ['Steam', 'Pro steam wand'],
      ['Grinder', 'Integrated burr'],
      ['Voltage', '220–240V · UAE plug'],
      ['Tier', 'Flagship / pro series'],
    ],
    inBox: ['JL10 Pro machine', 'Pro portafilter set', 'Quick-start guide', 'UAE warranty card'],
    warranty: 'UAE warranty + 48-hour service guarantee. Serviced locally in the UAE.',
    faq: [
      { q: 'Why a dual boiler?', a: 'Separate brew and steam boilers mean you pull a shot and steam milk simultaneously — the difference between a home machine and a café one.' },
      { q: 'How does the Club plan work?', a: 'Get the machine on a monthly plan that bundles the hardware with fresh coffee. The machine is yours after 12 months. Cancel anytime (see terms).' },
      { q: 'Is it serviced in the UAE?', a: 'Yes. Every machine includes a UAE warranty and a 48-hour service guarantee.' },
    ],
    reviews: [
      ['This is a café machine', 'Brewing and steaming at once changed my whole routine. Shots are consistent every single time.'],
      ['The PID is the difference', 'Dialed in my temperature once and it just holds. My espresso finally tastes the way it does at my favourite spot.'],
      ['Worth the step up', 'Came from a single-boiler and won’t go back. The touchscreen presets make it effortless for guests.'],
    ].map(([title, copy]) => ({ title, copy })),
  },
];

export function findMachine(slug?: string): MachineDetail | undefined {
  if (!slug) return undefined;
  const s = slug.toLowerCase();
  return MACHINE_DETAILS.find(m => m.slug === s || m.id.replace(/^mach-/, '') === s);
}

// Tabby-style "pay in 4" helper (UAE BNPL conversion lever).
export function payInFour(amount: number): { label: string; each: number } {
  return { label: TABBY_NOTE, each: Math.ceil(amount / 4) };
}

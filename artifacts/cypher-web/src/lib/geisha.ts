// Panama Geisha Reserve — the pinnacle of the Cypher range.
// Rare 100g micro-lot boxes, distinct from the competition-award Nobility lots.
export interface GeishaLot {
  slug: string;
  name: string;
  origin: string; // "Single Origin · Panama"
  region: string;
  altitude: string;
  varietal: string;
  process: string;
  notes: string[];
  price: number; // AED, per 100g box
  img: string; // local cleaned cutout
  blurb: string;
}

export const GEISHA_LOTS: GeishaLot[] = [
  {
    slug: 'flying-pumas',
    name: 'Flying Pumas',
    origin: 'Single Origin · Panama',
    region: 'Volcán, Chiriquí',
    altitude: '1,650 – 2,200 m',
    varietal: 'Geisha',
    process: 'Natural Anaerobic',
    notes: ['Lavender', 'Blueberry', 'Dark Cherry'],
    price: 330,
    img: '/bags/flying-pumas.png',
    blurb:
      'The estate borders La Amistad reserve — 178 hectares, only 60 planted, the rest preserved forest. Between 1,650 and 2,200 m on volcanic soil the cherry ripens slowly and builds sugar the whole way. The most elegant coffee in the release.',
  },
  {
    slug: 'intrinsic-cherry',
    name: 'Intrinsic Cherry',
    origin: 'Single Origin · Panama',
    region: 'Boquete, Chiriquí',
    altitude: '1,300 – 1,800 m',
    varietal: 'Geisha',
    process: 'Intrinsic Cherry',
    notes: ['Jasmine', 'Strawberry', 'Candied Orange'],
    price: 145,
    img: '/bags/intrinsic-cherry.png',
    blurb:
      'The loudest thing on the cupping table — and nothing was done to it. The cherry never leaves the bag it was picked into; it ferments in the open air with nothing introduced, nothing sealed. Pure, candied, electric.',
  },
  {
    slug: 'dynamic-cherry',
    name: 'Dynamic Cherry',
    origin: 'Single Origin · Panama',
    region: 'Boquete, Chiriquí',
    altitude: '1,300 – 1,800 m',
    varietal: 'Geisha',
    process: 'Dynamic Cherry',
    notes: ['Orange Blossom', 'Peach', 'Cherry'],
    price: 145,
    img: '/bags/dynamic-cherry.png',
    blurb:
      'The calmer twin to Intrinsic — same Boquete terroir, edges softened. Orange runs all the way through: orange blossom on the nose, soft and perfumed, then peach, then a clean cherry close. Rounder, slower, just as rare.',
  },
];

export const GEISHA_INTRO =
  'Geisha is the rarest cultivar in specialty coffee — low-yielding, fragile, and unmistakable in the cup. These are single-estate Panama micro-lots, roasted light to order in Dubai and boxed at 100g because there is simply very little of each.';

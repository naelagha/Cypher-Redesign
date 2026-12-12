export const FREE_SHIPPING_THRESHOLD = 150;

export function formatDhs(amount: number): string {
  return `Dhs. ${Math.abs(amount).toLocaleString('en-AE', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function formatFromDhs(amount: number): string {
  return `From ${formatDhs(amount)}`;
}

export const GRIND_OPTIONS = [
  'Whole Bean',
  'Espresso',
  'Pour Over / V60',
  'French Press',
  'Aeropress',
] as const;

export type GrindOption = (typeof GRIND_OPTIONS)[number];

export const WEIGHT_OPTIONS = [
  { id: '250g', label: '250g', multiplier: 1 },
  { id: '1kg', label: '1kg', multiplier: 3.6 },
] as const;

export type WeightOption = (typeof WEIGHT_OPTIONS)[number]['id'];

export interface CoffeeProduct {
  id: string;
  sku: string;
  name: string;
  img: string;
  origin: string;
  process: string;
  notes: string[];
  basePrice250g: number;
  rating: number;
  reviewCount: number;
  badge: string | null;
  badgeTone: 'green' | 'gold' | 'dark' | 'best' | 'new' | null;
  tags: string[];
  featured?: 'best-seller' | 'new-release' | 'hero-offer';
  description: string;
}

export interface SimpleProduct {
  id: string;
  sku: string;
  name: string;
  category: 'tea' | 'capsules-machines' | 'merch' | 'nabtih';
  subCategory: string;
  img: string;
  price: number;
  priceIsRange?: boolean;
  rating: number;
  reviewCount: number;
  badge?: string;
  badgeTone?: 'green' | 'gold' | 'dark' | 'best' | 'new' | 'nabtih';
  notes?: string[];
  options?: string[];
  optionLabel?: string;
  description: string;
}

export const COFFEE_PRODUCTS: CoffeeProduct[] = [
  {
    id: 'coffee-chanzo',
    sku: 'CYP-CHN-250',
    name: 'Chanzo',
    img: 'https://www.bycypher.com/cdn/shop/files/CHANZO_2025_-_250g.png',
    origin: 'Single Origin · Uganda',
    process: 'Washed · Light',
    notes: ['Black Tea', 'Bergamot', 'Lemon'],
    basePrice250g: 65,
    rating: 4.9,
    reviewCount: 142,
    badge: 'BEST SELLER',
    badgeTone: 'best',
    tags: ['single', 'light'],
    featured: 'best-seller',
    description: 'Bright washed Ugandan single origin with crisp black tea, bergamot, and zesty lemon finish.',
  },
  {
    id: 'coffee-guji',
    sku: 'CYP-GUJ-250',
    name: 'Guji',
    img: 'https://www.bycypher.com/cdn/shop/files/GUJI2026.png',
    origin: 'Single Origin · Ethiopia',
    process: 'Natural · Light-Medium',
    notes: ['Blueberry', 'Jasmine', 'Dark Chocolate'],
    basePrice250g: 65,
    rating: 4.9,
    reviewCount: 218,
    badge: 'NEW RELEASE',
    badgeTone: 'new',
    tags: ['single', 'light', 'specialty'],
    featured: 'new-release',
    description: '2026 Ethiopian natural harvest bursting with ripe blueberry, floral jasmine, and velvety dark chocolate.',
  },
  {
    id: 'coffee-mesele',
    sku: 'CYP-MES-250',
    name: 'Mesele',
    img: 'https://www.bycypher.com/cdn/shop/files/MESELE.png',
    origin: 'Single Origin · Ethiopia',
    process: 'Natural · Light',
    notes: ['Raspberry', 'Rose', 'Caramel'],
    basePrice250g: 80,
    rating: 5.0,
    reviewCount: 94,
    badge: 'PREMIUM',
    badgeTone: 'gold',
    tags: ['single', 'light', 'specialty'],
    description: 'Micro-lot Ethiopian natural with layered raspberry sweetness, fragrant rose, and silky caramel.',
  },
  {
    id: 'coffee-il-fenomeno',
    sku: 'CYP-FEN-250',
    name: 'Il Fenomeno',
    img: 'https://www.bycypher.com/cdn/shop/files/BRAZIL-ILFENOMENO.png',
    origin: 'Single Origin · Brazil',
    process: 'Natural · Medium',
    notes: ['Hazelnut', 'Milk Chocolate', 'Brown Sugar'],
    basePrice250g: 65,
    rating: 4.8,
    reviewCount: 167,
    badge: null,
    badgeTone: null,
    tags: ['single', 'medium'],
    description: 'Smooth Brazilian natural with roasted hazelnut, creamy milk chocolate, and brown sugar body.',
  },
  {
    id: 'coffee-magnifico',
    sku: 'CYP-MAG-250',
    name: 'Magnifico',
    img: 'https://www.bycypher.com/cdn/shop/files/MAGNIFICO.png',
    origin: 'Single Origin · Brazil',
    process: 'Natural · Medium',
    notes: ['Almond', 'Toffee', 'Dark Cherry'],
    basePrice250g: 65,
    rating: 4.8,
    reviewCount: 112,
    badge: null,
    badgeTone: null,
    tags: ['single', 'medium'],
    description: 'Balanced Brazilian single origin with toasted almond, butter toffee, and dark cherry richness.',
  },
  {
    id: 'coffee-kief',
    sku: 'CYP-KIF-250',
    name: 'Kief',
    img: 'https://www.bycypher.com/cdn/shop/files/WEBSITETEMPLATE_KIEF.png',
    origin: 'Single Origin · Burundi',
    process: 'Washed · Medium',
    notes: ['Plum', 'Red Apple', 'Brown Sugar'],
    basePrice250g: 65,
    rating: 4.9,
    reviewCount: 83,
    badge: 'LIMITED',
    badgeTone: 'dark',
    tags: ['single', 'medium', 'specialty'],
    description: 'Limited-lot Burundian washed coffee with juicy plum, crisp red apple, and caramelized sugar.',
  },
  {
    id: 'coffee-3broz',
    sku: 'CYP-3BR-250',
    name: '3BRoz',
    img: 'https://www.bycypher.com/cdn/shop/files/HOUSEBLEND-3BROZ.png',
    origin: 'Signature Blend',
    process: 'Espresso Blend · Medium',
    notes: ['Dark Chocolate', 'Caramel', 'Nuts'],
    basePrice250g: 58,
    rating: 4.9,
    reviewCount: 310,
    badge: 'BEST SELLER',
    badgeTone: 'best',
    tags: ['blend', 'medium'],
    featured: 'hero-offer',
    description: 'Cypher’s signature espresso house blend crafted for rich crema, dark chocolate depth, and sweet caramel.',
  },
  {
    id: 'coffee-nur-blend',
    sku: 'CYP-NUR-250',
    name: 'Nur Blend',
    img: 'https://www.bycypher.com/cdn/shop/files/HOUSEBLEND-NURBLEND.png',
    origin: 'House Blend',
    process: 'Omni Blend · Light-Med',
    notes: ['Honey', 'Citrus', 'Milk Chocolate'],
    basePrice250g: 65,
    rating: 4.8,
    reviewCount: 129,
    badge: 'LIGHT',
    badgeTone: 'green',
    tags: ['blend', 'light', 'specialty'],
    description: 'Versatile omni-roast house blend balancing wildflower honey, bright citrus, and smooth milk chocolate.',
  },
];

export const TEA_MATCHA_PRODUCTS: SimpleProduct[] = [
  {
    id: 'tea-ceremonial-matcha',
    sku: 'CYP-TEA-MAT',
    name: 'Kewel Ceremonial Matcha',
    category: 'tea',
    subCategory: 'Ceremonial Grade · Uji, Japan',
    img: 'https://www.bycypher.com/cdn/shop/files/40G_KEWEL_MATCHA_FRONTVIEW_1.png?width=600',
    price: 115,
    rating: 4.9,
    reviewCount: 96,
    badge: 'BEST SELLER',
    badgeTone: 'best',
    notes: ['Umami', 'Sweet Grass', 'Creamy Finish'],
    options: ['40g Tin'],
    optionLabel: 'Size',
    description: 'Stone-ground ceremonial-grade matcha from Uji with a vibrant emerald hue and smooth, lingering umami.',
  },
  {
    id: 'tea-yuzu-black',
    sku: 'CYP-TEA-YUZ',
    name: 'Japanese Yuzu Black Tea',
    category: 'tea',
    subCategory: 'Kewel · Citrus Black Tea',
    img: 'https://www.bycypher.com/cdn/shop/files/KC-JPYBLACKTEA50G-1_5305bcc9-07f4-4cd6-9af1-c3f2c36c4693.png?width=600',
    price: 44,
    rating: 4.9,
    reviewCount: 64,
    badge: 'NEW RELEASE',
    badgeTone: 'new',
    notes: ['Japanese Yuzu', 'Malty Black Tea', 'Honey'],
    options: ['50g'],
    optionLabel: 'Size',
    description: 'Full-bodied Japanese black tea layered with aromatic yuzu citrus — bright hot or over ice.',
  },
  {
    id: 'tea-high-mountain-oolong',
    sku: 'CYP-TEA-OOL',
    name: 'Milk Oolong Tea',
    category: 'tea',
    subCategory: 'Kewel · Whole Leaf Oolong',
    img: 'https://www.bycypher.com/cdn/shop/files/KC-MILKOOLONG50G-1_1982b1db-862e-477c-9795-3d3679471b4c.png?width=600',
    price: 44,
    rating: 4.8,
    reviewCount: 51,
    badge: 'SPECIALTY',
    badgeTone: 'gold',
    notes: ['Orchid', 'Creamy', 'White Peach'],
    options: ['50g'],
    optionLabel: 'Size',
    description: 'Lightly oxidized oolong with a naturally silky, milky body and soft orchid and stone-fruit aromatics.',
  },
  {
    id: 'tea-roasted-tieguanyin',
    sku: 'CYP-TEA-TGY',
    name: 'Da Hong Pao Oolong Tea',
    category: 'tea',
    subCategory: 'Kewel · Traditional Roast',
    img: 'https://www.bycypher.com/cdn/shop/files/KC-DAHONGPAO50G-1_6475ff9f-76a1-4389-a4a5-b366d56f6772.png?width=600',
    price: 37,
    rating: 4.8,
    reviewCount: 43,
    notes: ['Toasted', 'Dark Fruit', 'Mineral'],
    options: ['50g'],
    optionLabel: 'Size',
    description: 'A classic roasted Wuyi rock oolong — deep, warming, and mineral, made for coffee lovers who like body.',
  },
];

export const CAPSULES_MACHINES_PRODUCTS: SimpleProduct[] = [
  {
    id: 'cap-specialty-box',
    sku: 'CYP-CAP-10',
    name: 'Specialty Espresso Capsules',
    category: 'capsules-machines',
    subCategory: 'Nespresso® Compatible · 10 Pods',
    img: 'https://www.bycypher.com/cdn/shop/files/CAPSULE-BLACKSAVANNAH.png?width=600',
    price: 37,
    rating: 4.8,
    reviewCount: 184,
    badge: 'BEST SELLER',
    badgeTone: 'best',
    notes: ['Dark Chocolate', 'Caramel', '100% Specialty'],
    options: ['1 Box (10)', '3 Boxes (30)'],
    optionLabel: 'Pack',
    description: 'Freshly ground Cypher specialty espresso sealed in recyclable aluminum capsules.',
  },
  {
    id: 'cap-drip-box',
    sku: 'CYP-DRIP-10',
    name: 'Cypher Drip Coffee Box',
    category: 'capsules-machines',
    subCategory: 'Single-Serve Pour-Over · 10 Sachets',
    img: 'https://www.bycypher.com/cdn/shop/files/CYPHERDRIPCOFFEEBOX.png',
    price: 68,
    rating: 4.9,
    reviewCount: 137,
    badge: 'NEW RELEASE',
    badgeTone: 'new',
    notes: ['Travel Ready', 'No Equipment', 'Single Origin'],
    options: ['Assorted Box', 'Light Roast Box'],
    optionLabel: 'Selection',
    description: 'Specialty single-origin filter sachets — pour hot water anywhere for café-grade filter coffee.',
  },
  {
    id: 'mach-jl05',
    sku: 'CYP-MACH-JL05',
    name: 'JL05 Espresso Machine',
    category: 'capsules-machines',
    subCategory: 'Automatic Bean-to-Cup · Compact',
    img: 'https://www.bycypher.com/cdn/shop/files/JL05BWITHCYPHERLOGO1_1.png?width=600',
    price: 2899,
    rating: 4.9,
    reviewCount: 74,
    badge: 'HERO OFFER',
    badgeTone: 'green',
    notes: ['15 Bar Pump', 'Integrated Burr Grinder', '48h Support'],
    options: ['Buy Outright', 'Sub Plan (From Dhs. 506.00/mo)'],
    optionLabel: 'Purchase',
    description: 'Compact bean-to-cup specialist with built-in burr grinder, programmable cups, and automatic frothing.',
  },
  {
    id: 'mach-jl10',
    sku: 'CYP-MACH-JL10',
    name: 'JL10 Pro Espresso Machine',
    category: 'capsules-machines',
    subCategory: 'Dual Boiler · Touch Display',
    img: 'https://www.bycypher.com/cdn/shop/files/JL10WITHCYPHERLOGO.png?width=600',
    price: 4999,
    rating: 5.0,
    reviewCount: 49,
    badge: 'PRO SERIES',
    badgeTone: 'dark',
    notes: ['Dual Boiler', '19 Bar Pro Pump', 'PID Control'],
    options: ['Buy Outright', 'Sub Plan (From Dhs. 681.00/mo)'],
    optionLabel: 'Purchase',
    description: 'Flagship dual-boiler automatic espresso machine with smart touchscreen presets and barista-grade steam.',
  },
];

export const MERCH_PRODUCTS: SimpleProduct[] = [
  {
    id: 'merch-resilience',
    sku: 'CYP-MRC-RES',
    name: 'Resilience Graphic Tee',
    category: 'merch',
    subCategory: 'Heavyweight 280gsm Organic Cotton',
    img: 'https://www.bycypher.com/cdn/shop/files/RESILIENCE-BACK.png',
    price: 165,
    rating: 4.9,
    reviewCount: 58,
    badge: 'LIMITED',
    badgeTone: 'dark',
    options: ['S', 'M', 'L', 'XL'],
    optionLabel: 'Size',
    description: 'Oversized heavyweight Cypher Urban Roastery graphic tee printed in limited seasonal runs.',
  },
  {
    id: 'merch-the-cypher',
    sku: 'CYP-MRC-CYP',
    name: 'The Cypher Tee',
    category: 'merch',
    subCategory: 'Heavyweight 280gsm Organic Cotton',
    img: 'https://www.bycypher.com/cdn/shop/files/THECYPHER-BACK.png',
    price: 165,
    rating: 4.8,
    reviewCount: 42,
    badge: 'BEST SELLER',
    badgeTone: 'best',
    options: ['S', 'M', 'L', 'XL'],
    optionLabel: 'Size',
    description: 'Signature roastery back-print tee cut in a relaxed box fit for everyday studio wear.',
  },
  {
    id: 'merch-the-code',
    sku: 'CYP-MRC-COD',
    name: 'The Code Tee',
    category: 'merch',
    subCategory: 'Heavyweight 280gsm Organic Cotton',
    img: 'https://www.bycypher.com/cdn/shop/files/THECODE-BACK.png',
    price: 165,
    rating: 4.9,
    reviewCount: 37,
    options: ['S', 'M', 'L', 'XL'],
    optionLabel: 'Size',
    description: 'Minimal front crest with bold typographic back graphic inspired by Cypher’s roasting log.',
  },
];

export const NABTIH_PRODUCTS: SimpleProduct[] = [
  {
    id: 'nabtih-olive-oil',
    sku: 'NAB-OIL-500',
    name: 'High-Polyphenol Extra Virgin Olive Oil',
    category: 'nabtih',
    subCategory: 'Palestinian Olive Oil · Jenin, 500ml',
    img: 'https://www.bycypher.com/cdn/shop/files/NABTIHHIGHPOLYPHENOLOLIVEOILJENIN500ML-FRONT_ee7170c9-86db-444d-8e44-25d51542a6e6.png?width=600',
    price: 125,
    rating: 5.0,
    reviewCount: 156,
    badge: 'BEST SELLER',
    badgeTone: 'nabtih',
    notes: ['Cold Pressed', 'New Crop', 'Peppery Finish'],
    description: 'First-press high-polyphenol extra virgin olive oil, harvested by hand from Palestinian groves in Jenin.',
  },
  {
    id: 'nabtih-zaatar',
    sku: 'NAB-SPC-ZTR',
    name: 'Zaatar Water',
    category: 'nabtih',
    subCategory: 'Food & Spices · Distilled Pantry',
    img: 'https://www.bycypher.com/cdn/shop/files/ZAATAR_WATER_FRONT_b45373e5-a8a6-4894-8bbd-baf64c589bf6.png?width=600',
    price: 30,
    rating: 4.9,
    reviewCount: 118,
    badge: 'HERITAGE',
    badgeTone: 'gold',
    notes: ['Wild Thyme', 'Aromatic', 'Traditional'],
    description: 'Steam-distilled wild thyme water — a heritage Levantine pantry staple for cooking, dough, and digestion.',
  },
  {
    id: 'nabtih-ceramics',
    sku: 'NAB-CER-MIR',
    name: 'Ceramic Tile-Framed Wall Mirror',
    category: 'nabtih',
    subCategory: 'Ceramics · Handmade, 45 × 60cm',
    img: 'https://www.bycypher.com/cdn/shop/files/MIRROR_45x60_6a0e0e21-2386-464d-a31b-bc9a9f7efd88.png?width=600',
    price: 320,
    rating: 4.9,
    reviewCount: 73,
    badge: 'ARTISAN',
    badgeTone: 'nabtih',
    notes: ['Hand-Painted', 'Glazed Tile', 'One of a Kind'],
    description: 'A wall mirror framed in hand-painted glazed tiles, made in the traditional Levantine ceramic style.',
  },
  {
    id: 'nabtih-molasses',
    sku: 'NAB-FD-POM',
    name: 'Pomegranate Molasses',
    category: 'nabtih',
    subCategory: 'Food & Spices · Pantry',
    img: 'https://www.bycypher.com/cdn/shop/files/POMEGRANATEMOLASSESFRONT.png?width=600',
    price: 37,
    rating: 4.8,
    reviewCount: 64,
    badge: 'NEW RELEASE',
    badgeTone: 'new',
    notes: ['Tart & Sweet', 'Slow Reduced', 'Pure Fruit'],
    description: 'Thick, tangy pomegranate molasses slow-reduced from pure fruit — for dressings, marinades, and glazes.',
  },
  {
    id: 'nabtih-vinegar',
    sku: 'NAB-FD-APV',
    name: 'Apple Vinegar',
    category: 'nabtih',
    subCategory: 'Food & Spices · Naturally Fermented',
    img: 'https://www.bycypher.com/cdn/shop/files/APPLE_VINEGAR_FRONT_876b0485-e3a7-4b82-b7cc-3a2da531f34c.png?width=600',
    price: 25,
    rating: 4.9,
    reviewCount: 89,
    notes: ['Naturally Fermented', 'Raw', 'Unfiltered'],
    description: 'Naturally fermented raw apple vinegar — unfiltered and live, for cooking, dressings, and daily tonics.',
  },
];

export const ALL_CATALOG_PRODUCTS_FOR_SEO = [
  ...COFFEE_PRODUCTS.map(p => ({
    name: p.name,
    sku: p.sku,
    image: p.img,
    description: p.description,
    price: p.basePrice250g,
    rating: p.rating,
    reviewCount: p.reviewCount,
  })),
  ...TEA_MATCHA_PRODUCTS.map(p => ({
    name: p.name,
    sku: p.sku,
    image: p.img,
    description: p.description,
    price: p.price,
    rating: p.rating,
    reviewCount: p.reviewCount,
  })),
  ...CAPSULES_MACHINES_PRODUCTS.map(p => ({
    name: p.name,
    sku: p.sku,
    image: p.img,
    description: p.description,
    price: p.price,
    rating: p.rating,
    reviewCount: p.reviewCount,
  })),
  ...MERCH_PRODUCTS.map(p => ({
    name: p.name,
    sku: p.sku,
    image: p.img,
    description: p.description,
    price: p.price,
    rating: p.rating,
    reviewCount: p.reviewCount,
  })),
  ...NABTIH_PRODUCTS.map(p => ({
    name: p.name,
    sku: p.sku,
    image: p.img,
    description: p.description,
    price: p.price,
    rating: p.rating,
    reviewCount: p.reviewCount,
  })),
];

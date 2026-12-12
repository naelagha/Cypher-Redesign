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
    name: 'Ceremonial Uji Matcha',
    category: 'tea',
    subCategory: 'First Harvest · Kyoto, Japan',
    img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
    price: 115,
    rating: 4.9,
    reviewCount: 96,
    badge: 'BEST SELLER',
    badgeTone: 'best',
    notes: ['Umami', 'Sweet Grass', 'Creamy Finish'],
    options: ['30g Tin', '100g Pouch'],
    optionLabel: 'Size',
    description: 'Stone-ground first-harvest ceremonial matcha from Uji with vibrant emerald hue and smooth umami.',
  },
  {
    id: 'tea-yuzu-black',
    sku: 'CYP-TEA-YUZ',
    name: 'Yuzu Black Tea',
    category: 'tea',
    subCategory: 'Artisan Citrus Blend · Loose Leaf',
    img: 'https://images.unsplash.com/photo-1576092768241-dec231879fc3?auto=format&fit=crop&w=600&q=80',
    price: 72,
    rating: 4.9,
    reviewCount: 64,
    badge: 'NEW RELEASE',
    badgeTone: 'new',
    notes: ['Japanese Yuzu', 'Malty Black Tea', 'Honey'],
    options: ['75g Tin', '150g Refill'],
    optionLabel: 'Size',
    description: 'Full-bodied single-estate black tea infused with aromatic Japanese yuzu peel for hot or iced brews.',
  },
  {
    id: 'tea-high-mountain-oolong',
    sku: 'CYP-TEA-OOL',
    name: 'High Mountain Oolong',
    category: 'tea',
    subCategory: 'Alishan · Whole Leaf Oolong',
    img: 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?auto=format&fit=crop&w=600&q=80',
    price: 88,
    rating: 4.8,
    reviewCount: 51,
    badge: 'SPECIALTY',
    badgeTone: 'gold',
    notes: ['Orchid', 'White Peach', 'Butter'],
    options: ['60g Tin', '120g Refill'],
    optionLabel: 'Size',
    description: 'Lightly oxidized Taiwanese high-mountain oolong with silky orchid aromatics and stone-fruit sweetness.',
  },
  {
    id: 'tea-roasted-tieguanyin',
    sku: 'CYP-TEA-TGY',
    name: 'Charcoal Roasted Oolong',
    category: 'tea',
    subCategory: 'Traditional Roast · Whole Leaf',
    img: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=600&q=80',
    price: 84,
    rating: 4.8,
    reviewCount: 43,
    notes: ['Toasted Hazelnut', 'Apricot', 'Mineral'],
    options: ['60g Tin', '120g Refill'],
    optionLabel: 'Size',
    description: 'Slow charcoal-roasted oolong crafted for coffee lovers seeking depth, warmth, and clean finish.',
  },
];

export const CAPSULES_MACHINES_PRODUCTS: SimpleProduct[] = [
  {
    id: 'cap-specialty-box',
    sku: 'CYP-CAP-10',
    name: 'Specialty Espresso Capsules',
    category: 'capsules-machines',
    subCategory: 'Nespresso® Compatible · 10 Pods',
    img: 'https://www.bycypher.com/cdn/shop/files/HOUSEBLEND-3BROZ.png',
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
    img: 'https://www.bycypher.com/cdn/shop/files/JL05_Machine_600x.jpg',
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
    img: 'https://www.bycypher.com/cdn/shop/files/JL10_Machine_600x.jpg',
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
    name: 'Early Harvest Extra Virgin Olive Oil',
    category: 'nabtih',
    subCategory: 'Olive Oil · Jenin Highlands, 500ml',
    img: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?auto=format&fit=crop&w=600&q=80',
    price: 110,
    rating: 5.0,
    reviewCount: 156,
    badge: 'BEST SELLER',
    badgeTone: 'nabtih',
    notes: ['Cold Pressed', 'Single Grove', 'Peppery Finish'],
    description: 'First-press organic Nabali olive oil harvested by hand from ancient rain-fed Palestinian groves.',
  },
  {
    id: 'nabtih-zaatar',
    sku: 'NAB-SPC-ZTR',
    name: 'Wild Mountain Zaatar & Sumac Trio',
    category: 'nabtih',
    subCategory: 'Food & Spices · Pantry Set',
    img: 'https://images.unsplash.com/photo-1596040033229-a9821ebd058d?auto=format&fit=crop&w=600&q=80',
    price: 85,
    rating: 4.9,
    reviewCount: 118,
    badge: 'HERITAGE',
    badgeTone: 'gold',
    notes: ['Wild Thyme', 'Toasted Sesame', 'Sun-Dried Sumac'],
    description: 'Small-batch wild thyme zaatar, coarse crimson sumac, and roasted sesame stone-blended by women’s co-ops.',
  },
  {
    id: 'nabtih-ceramics',
    sku: 'NAB-CER-CUP',
    name: 'Hand-Painted Hebron Ceramic Set',
    category: 'nabtih',
    subCategory: 'Ceramics · 2 Espresso Cups & Tray',
    img: 'https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?auto=format&fit=crop&w=600&q=80',
    price: 195,
    rating: 4.9,
    reviewCount: 73,
    badge: 'ARTISAN',
    badgeTone: 'nabtih',
    notes: ['Hand-Thrown Clay', 'Lead-Free Glaze', 'One of a Kind'],
    description: 'Wheel-thrown ceramic espresso vessels and serving dish hand-painted by fourth-generation Hebron potters.',
  },
  {
    id: 'nabtih-homeware',
    sku: 'NAB-HOM-LIN',
    name: 'Tatreez Embroidered Table Runner',
    category: 'nabtih',
    subCategory: 'Homeware · 100% Natural Linen',
    img: 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=600&q=80',
    price: 240,
    rating: 4.8,
    reviewCount: 44,
    badge: 'NEW RELEASE',
    badgeTone: 'new',
    notes: ['Hand-Stitched', 'Unbleached Linen', 'Fair Trade'],
    description: 'Heirloom natural linen table runner adorned with traditional geometric embroidery motifs.',
  },
  {
    id: 'nabtih-skincare',
    sku: 'NAB-SKN-SOP',
    name: 'Nablus Olive Oil Botanical Soap & Balm',
    category: 'nabtih',
    subCategory: 'Skincare · Pure Olive & Laurel',
    img: 'https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=600&q=80',
    price: 95,
    rating: 4.9,
    reviewCount: 89,
    notes: ['Cold-Cured', 'Zero Synthetics', 'Sensitive Skin'],
    description: 'Traditional Nablus castile olive oil soap paired with soothing botanical olive-leaf hand balm.',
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

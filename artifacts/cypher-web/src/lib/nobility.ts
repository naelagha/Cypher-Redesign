/**
 * The Nobility Collection — Cypher's real award-winning micro-lots.
 * Every field (lot, rank, origin, varietal, altitude, price, box image) is real,
 * from bycypher.com/collections/award-winning-coffees. Sold as 200g micro-lots at
 * fixed prices (not the 250g/1kg model), so they live here, not in COFFEE_PRODUCTS.
 */

export type Award = 'COE' | 'GCA' | 'ACT' | 'PCA';

export type NobilityLot = {
  slug: string;
  name: string;
  origin: string; // "Country · Region"
  award: Award;
  credential: string;
  notes: string[];
  spec: string; // varietal · process · altitude
  price: number; // AED / 200g
  img: string;
};

/** Competition → ribbon label + brand colour. */
export const AWARDS: Record<Award, { label: string; bg: string; text: string }> = {
  COE: { label: 'Cup of Excellence', bg: '#334FB4', text: '#FBF5EA' },
  GCA: { label: 'GCA MENA · Gold', bg: '#F6B50B', text: '#202223' },
  ACT: { label: 'ACT Auction Winner', bg: '#00B18F', text: '#202223' },
  PCA: { label: 'Private Auction', bg: '#9A5FC0', text: '#FBF5EA' },
};

const CDN = 'https://cdn.shopify.com/s/files/1/1857/4371/files/';

export const NOBILITY_LOTS: NobilityLot[] = [
  {
    slug: 'cerro-azul-geisha-colombia',
    name: 'Cerro Azul Geisha',
    origin: 'Colombia · Valle del Cauca',
    award: 'GCA',
    credential: 'Gold · Filter Geisha · GCA MENA 2026',
    notes: ['Lavender', 'Strawberry', 'Hibiscus'],
    spec: 'Geisha · Natural · 1,700–2,000 m',
    price: 270,
    img: `${CDN}MENAGOLD2026-CERROAZUL-1.png?v=1792133645`,
  },
  {
    slug: 'geisha-suprema-bolivia',
    name: 'Geisha Suprema',
    origin: 'Bolivia · Caranavi',
    award: 'GCA',
    credential: 'Gold · Filter Geisha · GCA MENA 2026',
    notes: ['Jasmine', 'Lemon curd', 'Toffee'],
    spec: 'Geisha · Coco natural · 1,642 m',
    price: 200,
    img: `${CDN}MENAGOLD2026-GEISHASUPREMA-1.png?v=1792133604`,
  },
  {
    slug: 'finca-los-santos-geisha-peru',
    name: 'Finca Los Santos',
    origin: 'Peru · Amazonas',
    award: 'COE',
    credential: 'Cup of Excellence · National Winner',
    notes: ['Bergamot', 'White flowers', 'Caramel'],
    spec: 'Geisha · Washed · 1,700 m',
    price: 120,
    img: `${CDN}ACENATIONALWINNER2025-FINCALOSSANTOSGEISHA-1.png?v=1792133484`,
  },
  {
    slug: 'finca-huehuetepan-mexico',
    name: 'Finca Huehuetepan',
    origin: 'Mexico · Veracruz',
    award: 'COE',
    credential: 'Cup of Excellence Mexico 2024 · Rank 10',
    notes: ['Marmalade', 'Grapes', 'Vanilla', 'Dark cherry'],
    spec: 'Typica · Experimental natural · 1,300 m',
    price: 160,
    img: `${CDN}COE2024MEXICO-FINCAHUEHUETEPAN-1.png?v=1792134125`,
  },
  {
    slug: 'doi-tung-thailand',
    name: 'Doi Tung',
    origin: 'Thailand · Chiang Rai',
    award: 'COE',
    credential: 'Cup of Excellence Thailand 2024 · Rank 24',
    notes: ['Orange', 'Dried berries', 'Stone fruit'],
    spec: 'Gayo · Natural · 1,150 m',
    price: 125,
    img: `${CDN}COE2024THAILAND-DOITUNG-1.png?v=1792134365`,
  },
  {
    slug: 'thageini-supernatural-kenya',
    name: 'Thageini Supernatural',
    origin: 'Kenya · Nyeri',
    award: 'ACT',
    credential: 'ACT Auction Winner 2026',
    notes: ['Strawberry jam', 'Pineapple', 'Caramel'],
    spec: 'SL28 · Supernatural · 1,700–1,800 m',
    price: 130,
    img: `${CDN}ACT-THAGEINISUPERNATURTAL-1.png?v=1792133373`,
  },
  {
    slug: 'daki-farm-kenya',
    name: 'Daki Farm',
    origin: 'Kenya · Kiambu',
    award: 'ACT',
    credential: 'ACT Auction Winner 2026',
    notes: ['Ripe plum', 'Dried fig', 'Caramel'],
    spec: 'SL28, SL34 · Fully washed · 1,979 m',
    price: 115,
    img: `${CDN}ACT-DAKIFARM-1_851f2611-0179-41cc-bd87-54fe2bb5d793.png?v=1792133194`,
  },
  {
    slug: 'el-fuerte-bolivia',
    name: 'El Fuerte',
    origin: 'Bolivia · Samaipata',
    award: 'PCA',
    credential: 'Los Rodriguez Col. No. 3 · Rank 6',
    notes: ['Cheesecake', 'Caramel', 'Pecan', 'Prune'],
    spec: 'SL34 · Natural lactic · 1,600 m',
    price: 200,
    img: `${CDN}PCALOSRODRIGUEZCOL.NO.3-ELFUERTE-1.png?v=1792133896`,
  },
];

export const NOBILITY_SUMMARY: { award: Award; count: number }[] = [
  { award: 'COE', count: 3 },
  { award: 'GCA', count: 2 },
  { award: 'ACT', count: 2 },
  { award: 'PCA', count: 1 },
];

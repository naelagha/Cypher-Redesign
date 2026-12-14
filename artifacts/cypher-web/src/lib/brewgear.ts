// Brew Gear — real Cypher machine lineup + curated brewing equipment.
// Data mirrors the live bycypher.com range (prices in AED). Third-party brands
// are sold by Cypher Urban Roastery; images are the store's own product shots.

export interface GearMachine {
  brand: string;
  name: string;
  desc: string;
  price: number;
  img: string;
  tier: 'cypher' | 'home' | 'commercial';
}

export interface GearItem {
  name: string;
  cat: string;
  price: number;
  img: string;
}

export const GEAR_MACHINES: GearMachine[] = [
  { brand: 'Cypher', name: 'JL05B Automatic', desc: 'Automatic bean-to-cup · compact', price: 2399, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/JL05BWITHCYPHERLOGO1_1.png?width=600', tier: 'cypher' },
  { brand: 'Cypher', name: 'JL10 Pro', desc: 'Dual boiler · touch display', price: 4399, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/JL10WITHCYPHERLOGO.png?width=600', tier: 'cypher' },
  { brand: 'Sage', name: 'Sage Luxe Brewer Thermal', desc: 'Precision batch filter brewer', price: 1299, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/SDC456BSS4GUK1.png?width=600', tier: 'home' },
  { brand: 'Sage', name: 'Sage Bambino Plus', desc: 'Compact manual espresso', price: 1999, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/SES500_BSS_EMEA_Product_Front_View_01_RGB_v2.png?width=600', tier: 'home' },
  { brand: 'Lelit', name: 'Lelit Anna', desc: 'Entry prosumer espresso', price: 2499, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/ANNA2.png?width=600', tier: 'home' },
  { brand: 'xBloom', name: 'XBloom Studio', desc: 'App-guided single-serve brewer', price: 2782, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/Xbloom-Studio-Coffee-Machine-Offline-Blue-1_202cc729-5b71-410e-b62d-a2cbfd19e337.jpg?width=600', tier: 'home' },
  { brand: 'Sage', name: 'Sage Barista Express', desc: 'Manual espresso + grinder', price: 2799, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/SES870_SES875_BSS_EMEA_Product_Front_View_04_RGB_v1.png?width=600', tier: 'home' },
  { brand: 'Lelit', name: 'Lelit Anita', desc: 'PID single-boiler espresso', price: 2999, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/ANITA2.png?width=600', tier: 'home' },
  { brand: 'Sage', name: 'Sage Barista Express Impress', desc: 'Manual espresso + grinder', price: 3199, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/SES876_BSS_EMEA_Product_Front_View_04_RGB_v1.png?width=600', tier: 'home' },
  { brand: 'Lelit', name: 'Lelit Victoria', desc: 'Compact HX espresso', price: 3799, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/VICTORIA2_1976f27f-c6f6-4bbe-af8f-2822eec2a54a.png?width=600', tier: 'home' },
  { brand: 'Sage', name: 'Sage Barista Touch Impress Cold', desc: 'Touchscreen bean-to-cup', price: 5299, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/SES876BSS4GUK1.png?width=600', tier: 'home' },
  { brand: 'Lelit', name: 'Lelit Marax', desc: 'HX prosumer espresso', price: 5499, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/MARAX_HX_BRUSHED_STAINLESS_STEEL_1.png?width=600', tier: 'home' },
  { brand: 'Lelit', name: 'Lelit Kate', desc: 'Dual-boiler prosumer espresso', price: 5799, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/KATE2.png?width=600', tier: 'home' },
  { brand: 'Sage', name: 'Sage Oracle Jet', desc: 'Automatic prosumer espresso', price: 6999, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/SES985BSS4GUK1.png?width=600', tier: 'home' },
  { brand: 'Jura', name: 'Jura E8 Midnight Silver', desc: 'Automatic bean-to-cup', price: 8200, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/e8_ed_midnightsilver_packshot.jpg?width=600', tier: 'home' },
  { brand: 'La Marzocco', name: 'LINEA MINI R', desc: 'Iconic home espresso', price: 21525, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/Linea-Mini-Nera-mat-front.png?width=600', tier: 'commercial' },
  { brand: 'La Marzocco', name: 'Linea Classic S', desc: 'Commercial espresso', price: 48300, img: 'https://cdn.shopify.com/s/files/1/1857/4371/products/LineaclassicS-2g-1.png?width=600', tier: 'commercial' },
  { brand: 'La Marzocco', name: 'GB5 S', desc: 'Commercial 2-group espresso', price: 61110, img: 'https://cdn.shopify.com/s/files/1/1857/4371/products/gbs52groups.png?width=600', tier: 'commercial' },
  { brand: 'La Marzocco', name: 'LINEA PB', desc: 'Commercial 2-group espresso', price: 63525, img: 'https://cdn.shopify.com/s/files/1/1857/4371/products/lineapb2groups.png?width=600', tier: 'commercial' },
  { brand: 'La Marzocco', name: 'STRADA', desc: 'Pro competition espresso', price: 88200, img: 'https://cdn.shopify.com/s/files/1/1857/4371/products/strada2groups.png?width=600', tier: 'commercial' },
];

export const GEAR_ITEMS: GearItem[] = [
  { name: 'Timemore Mirror Basic 3 Coffee Scale', cat: 'Scale', price: 252, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/IF1016001490J.webp?width=600' },
  { name: 'Comandante C40 Nitro Blade Grinder', cat: 'Grinder', price: 1050, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/comandante_c40_nitro_blade_coffee_grinder_sunset.png?width=600' },
  { name: 'Acaia Lunar Espresso Scale', cat: 'Scale', price: 1102, img: 'https://cdn.shopify.com/s/files/1/1857/4371/products/acaia-lunar-espresso.png?width=600' },
  { name: 'Brewista Artisan Gooseneck Kettle', cat: 'Kettle', price: 603, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/BA10VKBS-MB1.png?width=600' },
  { name: 'Timemore Chestnut C3S Manual Grinder', cat: 'Grinder', price: 294, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/TIMEMORECHESTNUT1.png?width=600' },
  { name: 'Varia EVO Hand Grinder', cat: 'Grinder', price: 525, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/Black_bdaea063-eda6-4d6f-b0ad-a9e3b7bd0fd3.png?width=600' },
  { name: 'Baratza Encore ESP Grinder', cat: 'Grinder', price: 799, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/Baratza-EncoreESPGrinderBlackSKU495BLK-230V-G-2NotForCommercialUse1.png?width=600' },
  { name: 'Baratza Sette 270 Grinder', cat: 'Grinder', price: 1599, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/SETTE270230VCOFFEEGRINDER2.png?width=600' },
  { name: 'Varia AKU Electronic Scale', cat: 'Scale', price: 375, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/AKUMINIRED.png?width=600' },
  { name: 'Kalita Wave Stainless Steel Dripper', cat: 'Brewing', price: 255, img: 'https://cdn.shopify.com/s/files/1/1857/4371/products/KalitaWaveStainlessSteelDripper185.png?width=600' },
  { name: 'Timemore Coffee Server', cat: 'Brewing', price: 68, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/TimemoreCoffeeServer360mlSKU70TSR001AA008.png?width=600' },
  { name: 'Varia FLO Glass Server 600ml', cat: 'Brewing', price: 90, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/FLOW600ML.png?width=600' },
  { name: 'Arctic Cold Brew Coffee System', cat: 'Cold Brew', price: 160, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/ARCTICCOLDBREW.png?width=600' },
  { name: 'Sage The Smart Grinder Pro', cat: 'Grinder', price: 1299, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/BCG820BSSUK_5c626a7b-e7bc-47a1-868f-3539c6fdcdbc.png?width=600' },
];

export const GEAR_TIERS = [
  { id: 'cypher', label: 'Cypher Automatic', blurb: 'Our own bean-to-cup machines, serviced in the UAE.' },
  { id: 'home', label: 'Home & Prosumer', blurb: 'Sage, Lelit, Jura & xBloom — café control for the counter.' },
  { id: 'commercial', label: 'Commercial', blurb: 'La Marzocco icons for cafés and serious home bars.' },
] as const;

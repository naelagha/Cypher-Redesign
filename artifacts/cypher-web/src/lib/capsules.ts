// Cypher espresso capsules — Nespresso®-compatible, the full live flavour range.
// Prices in AED per 10-capsule sleeve. Notes are the roaster's own cup descriptors.

export interface Capsule {
  name: string;
  slug: string;
  price: number;
  img: string;
  tier: 'classic' | 'adventurous' | 'decaf';
  notes: string[];
}

export const CAPSULES: Capsule[] = [
  { name: 'Viva Palestina', slug: 'viva-palestina', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CPB_VIVAPALESTINA.png?width=600', tier: 'adventurous', notes: ['Red Apple', 'Sugarcane', 'Mandarin'] },
  { name: 'Carnival', slug: 'carnival', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CPB_CARNIVAL.png?width=600', tier: 'classic', notes: ['Dark Chocolate', 'Vanilla', 'Toffee'] },
  { name: 'Slingshot', slug: 'slingshot', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CPB_SLINGSHOT.png?width=600', tier: 'classic', notes: ['Molasses', 'Roasted Hazelnut', 'Butter Cookie'] },
  { name: 'Gonza', slug: 'gonza', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/GONZACYPHERCOFFEECAPSULE.png?width=600', tier: 'adventurous', notes: ['Dark Chocolate', 'Molasses', 'Prune'] },
  { name: 'Intenso', slug: 'intenso', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/INTENSO_0a51fb26-70d1-41ab-a2c7-e7bcb563b883.png?width=600', tier: 'classic', notes: ['Cacao Nibs', 'Chocolate', 'Caramel'] },
  { name: 'Ngila Estate', slug: 'ngila-state', price: 43, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/NGILASTATE_5860dd23-b858-4328-ad2f-468127f4a543.png?width=600', tier: 'classic', notes: ['Roasted Hazelnut', 'Cacao Nibs', 'Molasses'] },
  { name: 'Don Vito', slug: 'don-vito', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-DONVITO.png?width=600', tier: 'classic', notes: ['Cocoa', 'Nutty', 'Molasses'] },
  { name: 'Oro Miel', slug: 'oro-miel', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-OROMIEL.png?width=600', tier: 'classic', notes: ['Caramel', 'Honey', 'Brown Sugar'] },
  { name: 'Sol Rojo', slug: 'sol-rojo', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-SOLROJO.png?width=600', tier: 'classic', notes: ['Dried Orange', 'Plum', 'Caramel'] },
  { name: 'Black Savannah', slug: 'black-savannah', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-BLACKSAVANNAH.png?width=600', tier: 'classic', notes: ['Molasses', 'Chocolate', 'Apricot'] },
  { name: 'Savage Cherry', slug: 'savage-cherry', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-SAVAGECHERRY_6a8792b6-931f-41a8-82f7-3f7ba35f8fee.png?width=600', tier: 'adventurous', notes: ['Dried Apricot', 'Plum', 'Caramel Fudge'] },
  { name: 'Vappanero', slug: 'vappanero', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-VAPPANERO.png?width=600', tier: 'classic', notes: ['Chocolate', 'Caramel', 'Apple'] },
  { name: 'Sombre Dulce', slug: 'sombre-dulce', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-SOMBREDOLCE.png?width=600', tier: 'classic', notes: ['Baked Plum', 'Chocolate', 'Caramel'] },
  { name: 'Flor De Naranja', slug: 'flor-de-naranja', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-FLORDENARANJA.png?width=600', tier: 'adventurous', notes: ['Orange Zest', 'Floral', 'Caramel'] },
  { name: 'Norden', slug: 'norden', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CAPSULE-NORDEN.png?width=600', tier: 'classic', notes: ['Strawberry', 'Black Cherry', 'Vanilla'] },
  { name: 'Rosa', slug: 'rosa', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/ROSACYPHERCAPSULES.png?width=600', tier: 'adventurous', notes: ['Tea Rose', 'Caramel', 'Peach'] },
  { name: 'Geisha 720', slug: 'geisha-720', price: 60, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CYPHERCOFFEECAPSULE2025COLOMBIAGEISHA720.png?width=600', tier: 'adventurous', notes: ['Ripe Grape', 'Red Orange', 'Cranberry'] },
  { name: 'Santa Gertrudis Geisha', slug: 'santa-gertrudis', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CYPHERCOFFEECAPSULE2025ECUADORGEISHASANTAGERTRUDIS_d2d06a7f-77d2-4d98-b872-465b0bc24629.png?width=600', tier: 'adventurous', notes: ['Chamomile', 'Orange Blossom', 'Honeyed Lemon'] },
  { name: 'Amiyah', slug: 'amiyah', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CYPHERCOFFEECAPSULE2025CONGOAMIYAH_4935a2fe-83a0-4749-97fb-ab62d72a5d1c.png?width=600', tier: 'classic', notes: ['Chocolate Fudge', 'Caramel', 'Almonds'] },
  { name: 'Java', slug: 'java', price: 40, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CYPHERCOFFEECAPSULE2025COLOMBIAJAVA_a38998b2-88ac-4791-acbb-6d932810d93e.png?width=600', tier: 'adventurous', notes: ['Vanilla', 'Orange Zest', 'Raspberry'] },
  { name: 'Magnifico', slug: 'magnifico-1', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/MAGNIFICOCYPHERCOFFEECAPSULE.png?width=600', tier: 'classic', notes: ['Dark Chocolate', 'Dried Apricot', 'Hazelnut'] },
  { name: 'Mito', slug: 'mito-1', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/CPB_MITO.png?width=600', tier: 'classic', notes: ['Dark Chocolate', 'Prunes', 'Caramel'] },
  { name: 'Topisimo', slug: 'topisimo-1', price: 45, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/TOPISIMOCYPHERCOFFEECAPSULE.png?width=600', tier: 'adventurous', notes: ['Candied Orange', 'Chocolate Fudge', 'Baking Spice'] },
  { name: 'Bener Meriah', slug: 'bener-meriah', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/BENERMERIAH_7b9f45fb-3849-420b-a3cf-00c0d3210403.png?width=600', tier: 'classic', notes: ['Molasses', 'Brown Spices', 'Dark Chocolate'] },
  { name: 'Guatalon', slug: 'guatalon-1', price: 56, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/GUATALONCYPHERCAPSULE.png?width=600', tier: 'adventurous', notes: ['Grapefruit', 'Black Tea', 'Vanilla'] },
  { name: 'Decaf', slug: 'decaf-2', price: 38, img: 'https://cdn.shopify.com/s/files/1/1857/4371/files/DECAF_d439b34b-ad63-42da-bde9-830cca16b94f.png?width=600', tier: 'decaf', notes: ['Golden Raisin', 'Caramel', 'Honey'] },
];

export const CAPSULE_TIERS = [
  { id: 'all', label: 'All capsules' },
  { id: 'classic', label: 'Classic' },
  { id: 'adventurous', label: 'Adventurous' },
  { id: 'decaf', label: 'Decaf' },
] as const;

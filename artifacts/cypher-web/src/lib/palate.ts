import { CoffeeProduct } from '@/lib/catalog';

export type PalateKey = 'headstart' | 'coffisticated' | 'nobility';

export interface Palate {
  key: PalateKey;
  name: string;
  tagline: string;
  /** Ink-on-paper accent for the seal + label. */
  color: string;
  /** Vivid brand spot used to tint the product-stage arch (matches the seal's tier). */
  stageColor: string;
  /** Cypher's own engraved seal artwork for this tier (from their site). */
  seal: string;
}

export const PALATES: Record<PalateKey, Palate> = {
  headstart: {
    key: 'headstart',
    name: 'Headstart',
    tagline: 'New to specialty',
    color: '#C53327',
    stageColor: '#E23A2E',
    seal: '/seals/headstart.png',
  },
  coffisticated: {
    key: 'coffisticated',
    name: 'Coffisticated',
    tagline: 'You taste the difference',
    color: '#B07A08',
    stageColor: '#F3C13C',
    seal: '/seals/coffisticated.png',
  },
  nobility: {
    key: 'nobility',
    name: 'Nobility',
    tagline: 'The seasoned palate',
    color: '#0E7A5F',
    stageColor: '#00B18F',
    seal: '/seals/nobility.png',
  },
};

/**
 * Palate classification by product id for the roasts whose catalogue `tags`
 * don't yet carry a palate key. Keeps the catalogue untouched while every
 * coffee still resolves to one of the three Cypher palate seals.
 */
const OVERRIDES: Record<string, PalateKey> = {
  'coffee-chanzo': 'headstart',
  'coffee-guji': 'coffisticated',
  'coffee-mesele': 'coffisticated',
  'coffee-il-fenomeno': 'headstart',
  'coffee-magnifico': 'headstart',
  'coffee-kief': 'coffisticated',
  'coffee-3broz': 'headstart',
  'coffee-nur-blend': 'headstart',
};

/** Resolve a coffee's palate from its tags, then id override, else Coffisticated. */
export function palateOf(product: CoffeeProduct): Palate {
  const tag = product.tags?.find(
    t => t === 'headstart' || t === 'coffisticated' || t === 'nobility',
  ) as PalateKey | undefined;
  const key = tag ?? OVERRIDES[product.id] ?? 'coffisticated';
  return PALATES[key];
}

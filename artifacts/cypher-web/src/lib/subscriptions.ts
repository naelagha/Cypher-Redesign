// Real Shopify subscription products on the live bycypher.com store, matched
// from /collections/machines-coffee-subscription (2026-12-14). Used to carry a
// configured Cypher Club plan straight into the Shopify cart with the Monthly
// selling plan preselected — the flagship money action of the parallel facade.
//
//   JL05B – Coffee Subscription  (1/2/3 KG)
//   JL10  – Coffee Subscription  (1/2/3 KG)
//   Both bill on the same Monthly selling plan.

import { withUtm } from '@/lib/analytics';

export const SUB_SELLING_PLAN = '18832621886'; // "Monthly"

export type SubMachineId = 'JL05' | 'JL10';

// grams/month -> real Shopify subscription variant id
export const SUB_VARIANTS: Record<SubMachineId, Record<number, string>> = {
  JL05: { 1000: '53233239392574', 2000: '53233239425342', 3000: '53233239458110' },
  JL10: { 1000: '53266947539262', 2000: '53266947572030', 3000: '53266947604798' },
};

// Real monthly prices (AED, incl. VAT) exactly as the live store charges, so the
// facade never quotes a number that differs from what Shopify will bill.
export const SUB_PRICES: Record<SubMachineId, Record<number, number>> = {
  JL05: { 1000: 470, 2000: 750, 3000: 1029 },
  JL10: { 1000: 630, 2000: 900, 3000: 850 },
};

const SUB_FALLBACK = 'https://www.bycypher.com/collections/machines-coffee-subscription';

/** Compose a Shopify cart permalink that carries the configured plan + Monthly selling plan. */
export function buildSubscriptionCheckoutUrl(machineId: SubMachineId, grams: number): string {
  const variantId = SUB_VARIANTS[machineId]?.[grams];
  const base = variantId
    ? `https://www.bycypher.com/cart/${variantId}:1?selling_plan=${SUB_SELLING_PLAN}&storefront=true`
    : SUB_FALLBACK;
  return withUtm(base, 'club');
}

/**
 * Right-size Cypher's Shopify CDN images so phones don't pull full-res PNGs.
 * Shopify supports a `?width=` transform; we append it and build srcsets.
 * Non-CDN or data URLs pass through untouched.
 */
const CDN = /(?:cdn\.shopify\.com|bycypher\.com\/cdn)/i;

export function cdnImg(url: string, w: number): string {
  if (!url || !CDN.test(url)) return url;
  const [base, query = ''] = url.split('?');
  const params = new URLSearchParams(query);
  params.set('width', String(w));
  return `${base}?${params.toString()}`;
}

export function cdnSrcSet(url: string, widths: number[]): string {
  if (!url || !CDN.test(url)) return '';
  return widths.map(w => `${cdnImg(url, w)} ${w}w`).join(', ');
}

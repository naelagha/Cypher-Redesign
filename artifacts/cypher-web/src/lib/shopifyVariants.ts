// Real Shopify variant IDs for the live bycypher.com store, matched from
// /collections/coffee/products.json (2026-12-14). Used to carry the cart into
// the Shopify checkout as a /cart/{variantId}:{qty} permalink (seamless handoff).
// 18/20 coffees map cleanly; Chanzo & Amani are not on the current live store.

export interface ShopifyVariantEntry { handle: string; variants: Record<string, string>; }

export const SHOPIFY_COFFEE_VARIANTS: Record<string, ShopifyVariantEntry> = {
  'coffee-guji': { handle: 'guji-1', variants: { '250g': '46551719969086', '500g': '46551720001854' } },
  'coffee-mesele': { handle: 'mesele-ethiopia', variants: { '250g': '51409366548798', '500g': '51409366581566' } },
  'coffee-il-fenomeno': { handle: 'il-fenomeno-2', variants: { '250g': '44786811175230', '500g': '44786811207998' } },
  'coffee-magnifico': { handle: 'magnifico', variants: { '250g': '39264464535627', '500g': '39264464568395' } },
  'coffee-kief': { handle: 'kief', variants: { '250g': '39763087327307', '500g': '39763094405195' } },
  'coffee-3broz': { handle: '3broz', variants: { '250g': '31901152215115', '500g': '31901152247883' } },
  'coffee-nur-blend': { handle: 'nur', variants: { '250g': '37789429633', '500g': '37789429761' } },
  'coffee-fantasia': { handle: 'fantasia-guatemala', variants: { '250g': '55202636497214', '500g': '55202636529982' } },
  'coffee-wired': { handle: 'wired-costa-rica', variants: { '250g': '55202453258558', '500g': '55202453291326' } },
  'coffee-el-grande': { handle: 'el-grande-colombia', variants: { '250g': '55202416066878', '500g': '55202416099646' } },
  'coffee-bongo': { handle: 'bongo-burundi', variants: { '250g': '55202383692094', '500g': '55202383724862' } },
  'coffee-slingshot': { handle: 'slingshot-colombia', variants: { '250g': '54574809284926', '500g': '54574809317694' } },
  'coffee-solana': { handle: 'solana-kenya', variants: { '250g': '54144799179070', '500g': '54144799211838' } },
  'coffee-ruby': { handle: 'ruby-colombia', variants: { '250g': '54144793313598', '500g': '54364015984958' } },
  'coffee-magnolia': { handle: 'magnolia-colombia', variants: { '250g': '54353830117694', '500g': '54353830150462' } },
  'coffee-carnival': { handle: 'carnival-uganda', variants: { '250g': '54144776405310', '500g': '54144776438078' } },
  'coffee-kamunyaka': { handle: 'kamunyaka-kenya', variants: { '250g': '53868766134590', '500g': '53868766167358' } },
  'coffee-eclipse': { handle: 'eclipse-tanzania', variants: { '250g': '53685084160318', '500g': '53685084193086' } },
};


export const SHOPIFY_SIMPLE_VARIANTS: Record<string, string> = {
  'pantry-blackout': '54128688202046',
  'pantry-summer-coldbrew': '50209621410110',
  'gear-toddy': '39779995746379',
  'gear-arctic': '51874950381886',
  'gear-baratza': '51112833220926',
  'gear-timemore': '53055692603710',
  'gear-porlex': '39372657950795',
  'gear-brewista': '39620383932491',
  'pantry-decaf-colombia': '51149909393726',
  'pantry-cascara': '39646638407755',
  'gift-harmony': '52562252529982',
  'gift-med-box': '50038230810942',
  'gift-card-100': '39663550300235',
  'gift-card-barista': '52110004846910',
  // tea
  'tea-yuzu-black': '53904971039038',
  'tea-high-mountain-oolong': '55032914968894',
  'tea-roasted-tieguanyin': '55032873419070',
  'tea-japanese-black': '53904969040190',
  // caps
  'cap-drip-box': '53947576779070',
  // merch
  'merch-utility-beige': '54609921868094',
  'merch-acid-mayel': '54507000168766',
  'merch-black-og': '54507016487230',
  'merch-kabayan': '54507028873534',
  'merch-blue-logo': '54507842076990',
  'merch-nabtih-arab': '54507029496126',
  'merch-beige-soufi': '54677247000894',
  // nabtih
  'nabtih-olive-oil': '55072406765886',
  'nabtih-zaatar': '53061710217534',
  'nabtih-molasses': '51035899461950',
  'nabtih-vinegar': '53061710610750',
  'nabtih-oil-lebanese': '55239974519102',
  'nabtih-zaatar-pal': '39667875446859',
  'nabtih-zaatar-pom': '53061672206654',
  'nabtih-sumaq': '53061575803198',
  'nabtih-duqqa': '50495987024190',
  'nabtih-pickles': '53061687935294',
  'nabtih-cer-hummus': '51163553300798',
  'nabtih-cer-knafeh': '51149970669886',
  'nabtih-cer-fruit': '51164039840062',
  'nabtih-cer-round': '51179172462910',
  'nabtih-home-tissue': '45246915379518',
  'nabtih-gift-harmony': '52562252529982',
  'nabtih-skin-rose': '51391589974334',
  'nabtih-skin-lav': '51391604392254',
  'nabtih-skin-shower': '51391729336638',
};

/** Resolve a Shopify variant id from a product id + a weight-bearing label (e.g. '250g · Whole bean'). */
export function resolveShopifyVariant(productId: string, variantLabel?: string): string | null {
  const simple = SHOPIFY_SIMPLE_VARIANTS[productId];
  if (simple) return simple;
  const entry = SHOPIFY_COFFEE_VARIANTS[productId];
  if (!entry) return null;
  const label = (variantLabel || '').toLowerCase();
  const weight = label.includes('500') ? '500g' : '250g';
  return entry.variants[weight] || entry.variants['250g'] || null;
}

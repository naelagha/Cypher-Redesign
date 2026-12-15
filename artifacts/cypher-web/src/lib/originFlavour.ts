/**
 * Small-but-precise brand details:
 *  - national flag colours for a coffee's origin
 *  - a tasting-note → colour system (the specialty-coffee flavour wheel)
 * Both use flat spot colours, matching Cypher's riso/letterpress identity.
 */

/** Country → its flag's key stripe colours (2–4 bands). */
/**
 * A tiny flag chip. `dir` fixes the orientation that was previously wrong for
 * every flag (all were rendered as vertical stripes, so Uganda read as Belgium):
 *   h = horizontal bands · v = vertical bands · diag = diagonal · brazil = field + diamond.
 * Multi-band or emblem flags are approximated to their dominant colours — enough
 * to read correctly at 16×11px.
 */
export type FlagDir = 'h' | 'v' | 'diag' | 'brazil';
export interface FlagSpec { stripes: string[]; dir: FlagDir }

export const COUNTRY_FLAGS: Record<string, FlagSpec> = {
  Uganda: { stripes: ['#000000', '#FCDC04', '#D90000'], dir: 'h' },
  Ethiopia: { stripes: ['#078930', '#FCDD09', '#DA121A'], dir: 'h' },
  Kenya: { stripes: ['#000000', '#BB0000', '#006600'], dir: 'h' },
  Colombia: { stripes: ['#FCD116', '#003893', '#CE1126'], dir: 'h' },
  Panama: { stripes: ['#D21034', '#FFFFFF', '#005293'], dir: 'v' },
  Brazil: { stripes: ['#009C3B', '#FFDF00', '#002776'], dir: 'brazil' },
  Burundi: { stripes: ['#CE1126', '#FFFFFF', '#1EB53A'], dir: 'diag' },
  Tanzania: { stripes: ['#1EB53A', '#000000', '#00A3DD'], dir: 'diag' },
  'Costa Rica': { stripes: ['#002B7F', '#FFFFFF', '#CE1126'], dir: 'h' },
  Indonesia: { stripes: ['#CE1126', '#FFFFFF'], dir: 'h' },
  Rwanda: { stripes: ['#00A1DE', '#FAD201', '#20603D'], dir: 'h' },
  Guatemala: { stripes: ['#4997D0', '#FFFFFF', '#4997D0'], dir: 'v' },
  Peru: { stripes: ['#D91023', '#FFFFFF', '#D91023'], dir: 'v' },
  Yemen: { stripes: ['#CE1126', '#FFFFFF', '#000000'], dir: 'h' },
  Honduras: { stripes: ['#0073CF', '#FFFFFF', '#0073CF'], dir: 'h' },
  'El Salvador': { stripes: ['#0F47AF', '#FFFFFF', '#0F47AF'], dir: 'h' },
  Nicaragua: { stripes: ['#0067C6', '#FFFFFF', '#0067C6'], dir: 'h' },
  India: { stripes: ['#FF9933', '#FFFFFF', '#138808'], dir: 'h' },
  Mexico: { stripes: ['#006847', '#FFFFFF', '#CE1126'], dir: 'v' },
  Bolivia: { stripes: ['#DA291C', '#F4E400', '#007934'], dir: 'h' },
  Thailand: { stripes: ['#A51931', '#FFFFFF', '#2D2A4A'], dir: 'h' },
};

/** Pull the origin country out of a label like "Single Origin · Ethiopia". */
export function flagFor(origin: string | undefined): FlagSpec | null {
  if (!origin) return null;
  const cleaned = origin.replace(/^Single Origin\s*·\s*/i, '').split('·')[0].trim();
  if (/blend/i.test(cleaned) || !cleaned) return null;
  return COUNTRY_FLAGS[cleaned] ?? null;
}

/** Exact-match tasting notes → colour. */
const FLAVOUR_EXACT: Record<string, string> = {
  'black tea': '#7A4A24',
  bergamot: '#C7A33B',
  lemon: '#E8C63B',
  blueberry: '#4157A6',
  jasmine: '#E7CBD6',
  'dark chocolate': '#4B2E2B',
  'milk chocolate': '#7B5233',
  chocolate: '#5A3A2E',
  caramel: '#C98A3C',
  toffee: '#A96A2C',
  'brown sugar': '#9C6B3F',
  honey: '#E0A32E',
  almond: '#D8C3A5',
  nuts: '#C2A878',
  'dark cherry': '#8B1E3F',
  cherry: '#A52238',
  'red apple': '#C62B35',
  plum: '#6E3A5F',
  berry: '#7E3B8A',
  citrus: '#E6B800',
  orange: '#E8862E',
  stonefruit: '#E8A04C',
  'stone fruit': '#E8A04C',
  apricot: '#E8902E',
  floral: '#DDA0B4',
  rose: '#D06A8A',
  molasses: '#3E2B23',
  cocoa: '#5A3A2E',
  vanilla: '#E3D7B0',
  'dried fruit': '#8A4B3A',
  'tropical fruit': '#E59A2E',
  grape: '#5E3A6E',
  grapes: '#5E3A6E',
  lime: '#8FB63A',
  peach: '#E8A878',
  tea: '#8A5A2E',
  marmalade: '#E8862E',
  hibiscus: '#C8406A',
  lavender: '#9F8BC7',
  strawberry: '#D83A4A',
  'strawberry jam': '#C22D3E',
  pineapple: '#E8C23B',
  'dried berries': '#7E3B8A',
  'dried fig': '#7A4B3A',
  'white flowers': '#E7D9E0',
  'lemon curd': '#E8C63B',
  'ripe plum': '#6E3A5F',
  pecan: '#B98A5A',
  prune: '#5A3340',
  cheesecake: '#E6D7B8',
};

/** Keyword fallbacks so unseen notes still get a sensible hue. */
function flavourFallback(note: string): string {
  const n = note.toLowerCase();
  if (/choc|cocoa|mocha/.test(n)) return '#5A3A2E';
  if (/caramel|toffee|sugar|honey|butterscotch/.test(n)) return '#C98A3C';
  if (/lemon|citrus|lime|grapefruit/.test(n)) return '#E6B800';
  if (/orange|tangerine|mandarin/.test(n)) return '#E8862E';
  if (/berry|blueberr|blackcurrant|currant/.test(n)) return '#5E4AA0';
  if (/cherry|apple|plum|grape|fruit|peach|apricot/.test(n)) return '#A52238';
  if (/floral|jasmine|rose|lavender|blossom/.test(n)) return '#DDA0B4';
  if (/nut|almond|hazel|pecan|walnut/.test(n)) return '#C2A878';
  if (/tea/.test(n)) return '#7A4A24';
  if (/spice|cinnamon|clove|pepper/.test(n)) return '#9A4B22';
  if (/vanilla|cream|milk/.test(n)) return '#E3D7B0';
  return '#8A7A5A';
}

export function flavourColor(note: string): string {
  return FLAVOUR_EXACT[note.trim().toLowerCase()] ?? flavourFallback(note);
}

/**
 * Roast level pulled from a process label like "Washed · Light" → the real,
 * honest signal that replaces invented star ratings on product cards. Returns
 * null when the label carries no roast word (process only).
 */
const ROAST_COLORS: Record<string, string> = {
  Light: '#C68A4B',
  'Light-Medium': '#A86A33',
  'Medium-Light': '#A86A33',
  'Light-Med': '#A86A33',
  Medium: '#7A4A24',
  'Medium-Dark': '#53320F',
  Dark: '#3A2110',
};

export function roastLevel(process: string): { label: string; color: string } | null {
  const parts = process.split('·').map(s => s.trim()).filter(Boolean);
  const lvl = parts.length > 1 ? parts[parts.length - 1] : '';
  if (!lvl || !ROAST_COLORS[lvl]) return null;
  return { label: lvl, color: ROAST_COLORS[lvl] };
}

/** Roast depth on a 1–5 scale, for the engraved bean register. */
const ROAST_DEPTH: Record<string, number> = {
  Light: 1,
  'Light-Medium': 2,
  'Medium-Light': 2,
  'Light-Med': 2,
  Medium: 3,
  'Medium-Dark': 4,
  Dark: 5,
};

export function roastDepth(process: string): number {
  const parts = process.split('·').map(s => s.trim()).filter(Boolean);
  const lvl = parts.length > 1 ? parts[parts.length - 1] : '';
  return ROAST_DEPTH[lvl] ?? 0;
}

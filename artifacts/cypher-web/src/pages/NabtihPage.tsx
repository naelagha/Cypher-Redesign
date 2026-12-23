import { useEffect, useState, type ReactNode } from 'react';
import SiteHeader from '@/components/sections/SiteHeader';
import SiteFooter from '@/components/sections/SiteFooter';
import NabtihSection from '@/components/sections/NabtihSection';
import { ArabicKicker } from '@/components/RoasterStamp';
import { NABTIH_PRODUCTS } from '@/lib/catalog';
import { cdnImg, cdnSrcSet } from '@/lib/img';

/* Nabtih's own palette — Cypher's Palestinian-heritage sister house */
const NAVY = '#15324E';
const CREAM = '#F4EBDB';
const OLIVE = '#7A9A4E';
const GOLD = '#E3A82B';

/* A simple engraved olive sprig for the heritage register */
function OliveSprig({ className = '', color = CREAM }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 120 54" fill="none" className={className} aria-hidden="true">
      <path d="M6 48C34 44 70 32 116 8" stroke={color} strokeWidth="1.6" strokeLinecap="round" />
      <g stroke={color} strokeWidth="1.3" fill="none">
        <path d="M30 40C26 33 30 25 39 24C40 32 37 38 30 40Z" />
        <path d="M54 32C50 25 55 17 64 16C65 24 61 30 54 32Z" />
        <path d="M80 22C76 15 81 7 90 6C91 14 87 20 80 22Z" />
      </g>
      <g fill={OLIVE} stroke={color} strokeWidth="1.1">
        <ellipse cx="44" cy="39" rx="4.2" ry="5.4" transform="rotate(24 44 39)" />
        <ellipse cx="70" cy="30" rx="4.2" ry="5.4" transform="rotate(24 70 30)" />
        <ellipse cx="98" cy="18" rx="4.2" ry="5.4" transform="rotate(24 98 18)" />
      </g>
    </svg>
  );
}

const CATEGORIES: { label: string; ar: string; match: string; blurb: string; icon: ReactNode }[] = [
  {
    label: 'Olive Oil', ar: 'زيت الزيتون', match: 'Olive Oil',
    blurb: 'Single-estate Jenin & Lebanese, cold-pressed.',
    icon: <path d="M20 6h8M24 6v6M18 12h12l2 6v18a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4V18l2-6ZM18 24h12" />,
  },
  {
    label: 'Food & Spices', ar: 'مؤونة وبهارات', match: 'Food & Spices',
    blurb: "Za'atar, sumac, pickles & fermented pantry.",
    icon: <path d="M14 18h20l-2 22a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3L14 18ZM18 18v-4a6 6 0 0 1 12 0v4M14 26h20" />,
  },
  {
    label: 'Ceramics', ar: 'خزف', match: 'Ceramics',
    blurb: 'Hand-painted Hebron bowls & platters.',
    icon: <path d="M8 22h32c0 10-7 18-16 18S8 32 8 22ZM16 22c0-5 3.6-8 8-8s8 3 8 8" />,
  },
  {
    label: 'Homeware', ar: 'لوازم المنزل', match: 'Homeware',
    blurb: 'Serveware, gift boxes & hand-made home.',
    icon: <path d="M8 24 24 10l16 14M12 22v16h24V22M20 38V28h8v10" />,
  },
  {
    label: 'Skincare', ar: 'عناية', match: 'Skincare',
    blurb: 'Olive-oil soaps & botanical body care.',
    icon: <path d="M16 20h16v18a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4V20ZM20 20v-3a4 4 0 0 1 8 0v3M24 28v8M20 32h8" />,
  },
];

function catCount(match: string) {
  return NABTIH_PRODUCTS.filter(p => p.subCategory.startsWith(match)).length;
}

export default function NabtihPage() {
  const [shopCat, setShopCat] = useState('all');
  useEffect(() => {
    window.scrollTo(0, 0);
    const prev = document.title;
    document.title = "Nabtih — Palestinian Olive Oil, Za'atar & Ceramics | Cypher Urban Roastery";
    return () => { document.title = prev; };
  }, []);

  return (
    <div className="cypher-print-home min-h-screen bg-white">
      <SiteHeader />

      {/* ── Heritage hero ─────────────────────────────────────────── */}
      <section className="relative overflow-hidden border-b-4 border-black" style={{ backgroundColor: NAVY, color: CREAM }}>
        <OliveSprig className="pointer-events-none absolute -top-2 right-6 w-[260px] opacity-[0.22] md:w-[360px]" />
        <OliveSprig className="pointer-events-none absolute bottom-4 left-0 w-[220px] -scale-x-100 opacity-[0.16] md:w-[300px]" />
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-10 px-6 py-16 md:grid-cols-2 md:px-12 md:py-24">
          <div>
            <ArabicKicker ar="نبتة" en="By Cypher · Palestinian heritage" dark onColorBlock />
            <h1 className="mt-5 font-display text-[44px] uppercase leading-[0.96] tracking-[-0.01em] sm:text-[62px]">
              Rooted in{' '}
              <span style={{ color: GOLD }}>Palestine.</span>
            </h1>
            <p className="mt-5 max-w-[500px] text-[17px] leading-[1.6]" style={{ color: 'rgba(244,235,219,0.82)' }}>
              Cypher&apos;s sister house. Olive oil pressed in Jenin, za&apos;atar from West Bank co-ops,
              ceramics hand-painted in Hebron — carried direct from Palestinian groves and artisans to your table.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#nabtih-world"
                className="inline-flex min-h-11 items-center rounded-[3px] border-2 border-black px-7 py-3 font-stamp text-[13px] font-bold uppercase tracking-[0.06em] text-black shadow-[4px_4px_0_rgba(0,0,0,0.9)] transition-transform hover:-translate-y-[2px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EBDB]"
                style={{ backgroundColor: GOLD }}
              >
                Shop the pantry
              </a>
              <a href="#nabtih-story" className="rounded-[2px] font-stamp text-[12px] uppercase tracking-[0.06em] underline underline-offset-4 decoration-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F4EBDB]" style={{ color: CREAM }}>
                The olive story
              </a>
            </div>
          </div>

          <div className="relative rotate-[1deg] overflow-hidden rounded-[4px] border-2 border-black shadow-[6px_6px_0_rgba(0,0,0,0.85)]">
            <img
              src={cdnImg('https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png', 1000)}
              srcSet={cdnSrcSet('https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png', [600, 900, 1200])}
              sizes="(max-width: 768px) 92vw, 620px"
              alt="Nabtih by Cypher — Palestinian olive oil, spices, ceramics and homeware"
              className="h-auto w-full"
              loading="eager"
            />
          </div>
        </div>
      </section>

      {/* ── Shop by category ──────────────────────────────────────── */}
      <section className="bg-[#EFE4CF] py-16 px-6 md:px-12 md:py-20">
        <div className="mx-auto max-w-[1400px]">
          <div data-reveal="">
            <ArabicKicker ar="تسوّق حسب الصنف" en="Shop by category" />
            <h2 className="mt-1 font-display text-[30px] uppercase leading-none text-black md:text-[38px]">
              Five shelves from home
            </h2>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-4 md:grid-cols-5">
            {CATEGORIES.map((c, i) => (
              <a
                key={c.match}
                href="#nabtih-world"
                onClick={() => setShopCat(c.match)}
                data-reveal=""
                data-reveal-delay={i * 70}
                className={`group flex flex-col rounded-[4px] border-2 border-black bg-[#FBF5EA] p-5 shadow-[3px_3px_0_rgba(0,0,0,0.85)] transition-transform hover:-translate-y-[3px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${
                  // last card of an odd count orphans at 2-up on mobile → let it span the row
                  i === CATEGORIES.length - 1 && CATEGORIES.length % 2 === 1 ? 'col-span-2 md:col-span-1' : ''
                }`}
              >
                <svg viewBox="0 0 48 48" className="h-10 w-10" fill="none" stroke={NAVY} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {c.icon}
                </svg>
                <span className="mt-4 font-stamp text-[10px] uppercase tracking-[0.1em]" style={{ color: OLIVE }}>{c.ar}</span>
                <span className="font-display text-[18px] uppercase leading-tight text-black">{c.label}</span>
                <span className="mt-1 text-[12.5px] leading-[1.45] text-[#45494B]">{c.blurb}</span>
                <span className="mt-3 font-stamp text-[10.5px] uppercase tracking-[0.08em] text-black/50">
                  {catCount(c.match)} {catCount(c.match) === 1 ? 'product' : 'products'}
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ── The olive story ───────────────────────────────────────── */}
      <section id="nabtih-story" className="relative overflow-hidden border-y-4 border-black" style={{ backgroundColor: NAVY, color: CREAM }}>
        <div className="grid md:grid-cols-2">
          <div data-reveal="" className="order-2 flex flex-col justify-center px-6 py-16 md:order-1 md:px-12 md:py-20">
            <ArabicKicker ar="من المصدر" en="Direct, not brokered" dark onColorBlock />
            <h2 className="mt-4 font-display text-[30px] uppercase leading-[1.02] md:text-[40px]">
              Harvested by the family<br />that grew it.
            </h2>
            <p className="mt-5 max-w-[520px] text-[16px] leading-[1.65]" style={{ color: 'rgba(244,235,219,0.82)' }}>
              Nabtih works the way Cypher works: straight to the source. The oil is milled within hours of
              picking in Jenin; the za&apos;atar is dried and blended by the co-ops that grow the thyme; the
              ceramics are turned and painted by Hebron families who have done it for generations. No middle
              shelf, no re-labelling — just Palestinian hands and a short line to your kitchen.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-4">
              {[
                { n: '3', l: 'Harvest regions' },
                { n: '23', l: 'Pantry & home goods' },
                { n: '100%', l: 'Direct from makers' },
              ].map(s => (
                <div key={s.l}>
                  <div className="font-display text-[34px] leading-none tabular-nums" style={{ color: GOLD }}>{s.n}</div>
                  <div className="mt-1 font-stamp text-[10.5px] uppercase tracking-[0.08em]" style={{ color: 'rgba(244,235,219,0.7)' }}>{s.l}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="order-1 md:order-2">
            <img
              src="https://www.bycypher.com/cdn/shop/files/NABTIH_1.jpg?width=1280"
              srcSet="https://www.bycypher.com/cdn/shop/files/NABTIH_1.jpg?width=900 900w, https://www.bycypher.com/cdn/shop/files/NABTIH_1.jpg?width=1280 1280w"
              sizes="(max-width: 768px) 100vw, 50vw"
              alt="Nabtih heritage pattern"
              className="h-[240px] w-full object-cover md:h-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>

      {/* ── Shop (reuses the Nabtih product browser) ──────────────── */}
      <NabtihSection embedded activeCat={shopCat} onCatChange={setShopCat} />

      <SiteFooter />
    </div>
  );
}

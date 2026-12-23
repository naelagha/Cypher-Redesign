import { useState } from 'react';
import { CyShield, CySprout } from '@/components/icons/cypher';
import { NABTIH_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { StampTag, ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { NabtihStage, nabtihStageAccentFor } from '@/components/NabtihStage';
import { cdnImg, cdnSrcSet } from '@/lib/img';

const NABTIH_FILTERS = [
  { label: 'All Nabtih', match: 'all' },
  { label: 'Olive oil', match: 'Olive Oil' },
  { label: 'Food & spices', match: 'Food & Spices' },
  { label: 'Ceramics', match: 'Ceramics' },
  { label: 'Homeware', match: 'Homeware' },
  { label: 'Skincare', match: 'Skincare' },
];

function NabtihCard({ product, wide = false }: { product: SimpleProduct; wide?: boolean }) {
  const { addItem } = useCart();

  const handleQuickAdd = () => {
    addItem({
      key: `${product.id}-default`,
      productId: product.id,
      name: product.name,
      image: product.img,
      unitPrice: product.price,
      variantLabel: product.subCategory.split('·')[0].trim(),
      category: 'nabtih',
    });
  };

  return (
    <article
      data-testid={`card-nabtih-${product.id}`}
      className={`group bg-[#FBF5EA] border border-black/14 rounded-[4px] overflow-hidden relative flex transition-colors hover:border-black/40 ${
        wide ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <StampTag tone={product.badgeTone === 'gold' ? 'gold' : 'cherry'}>
            {product.badge}
          </StampTag>
        </div>
      )}

      <div
        className={`${
          wide ? 'md:w-[44%] h-[230px] md:h-auto' : 'h-[190px]'
        } bg-[#E8DFCE] overflow-hidden shrink-0 border-b ${
          wide ? 'md:border-b-0 md:border-r' : ''
        } border-black/12 relative flex items-center justify-center p-4`}
      >
        <NabtihStage accent={nabtihStageAccentFor(product.id)} />
        <img
          src={cdnImg(product.img, 560)}
          srcSet={cdnSrcSet(product.img, [280, 420, 560])}
          sizes="(max-width: 640px) 90vw, 320px"
          alt={product.name}
          className="w-full h-full object-contain relative z-10 drop-shadow-[0_6px_10px_rgba(0,0,0,0.12)] transition-transform duration-500 ease-out group-hover:scale-[1.045] motion-reduce:transition-none"
          loading="lazy"
        />
      </div>

      <div className={`p-4 sm:p-5 flex flex-col flex-1 ${wide ? 'md:justify-center' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <StampTag tone="muted">{product.subCategory.split('·')[0].trim()}</StampTag>
        </div>

        <h3 className={`font-display text-black uppercase mb-1.5 leading-snug ${wide ? 'text-[24px]' : 'text-[18px]'}`}>
          {product.name}
        </h3>
        <p className="text-[13px] text-[#45494B] leading-[1.55] mb-3">
          {product.description}
        </p>

        {product.notes && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.notes.map(note => (
              <StampTag key={note} tone="muted">
                {note}
              </StampTag>
            ))}
          </div>
        )}

        <div className={wide ? 'mt-6' : 'mt-auto'}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[18px] font-bold text-black tabular-nums">
              {formatDhs(product.price)}
            </span>
            <StampButton as="button" onClick={handleQuickAdd} tone="ink" size="sm" className="shrink-0" data-testid={`button-quick-add-${product.id}`}>
              Add to cart
            </StampButton>
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-[#45494B] pt-2 border-t border-black/10">
            <CyShield size={13} className="text-black shrink-0" />
            <span>Direct from Palestinian farms &amp; artisans</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function NabtihSection({
  embedded = false,
  activeCat: controlledCat,
  onCatChange,
}: {
  embedded?: boolean;
  /** When provided, the filter is controlled by the parent (e.g. the landing page's
   *  category cards); otherwise the section manages its own filter state. */
  activeCat?: string;
  onCatChange?: (match: string) => void;
}) {
  const [internalCat, setInternalCat] = useState('all');
  const activeCat = controlledCat !== undefined ? controlledCat : internalCat;
  const setActiveCat = onCatChange ?? setInternalCat;

  const filtered =
    activeCat === 'all'
      ? NABTIH_PRODUCTS
      : NABTIH_PRODUCTS.filter(p => p.subCategory.startsWith(activeCat));

  const [leadItem, ...restItems] = filtered;

  return (
    <section id="nabtih-world" className={`bg-[#EFE4CF] ${embedded ? '' : 'border-t-4 border-black'}`}>
      {/* Distinct Sister-World Poster Divider */}
      {!embedded && <>
      <div className="bg-[#202223] text-[#FBF5EA] py-3 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3 text-[12px] font-stamp uppercase tracking-[.06em]">
          <span className="inline-flex items-center gap-2">
            <CySprout size={14} className="text-[#F3C13C]" />
            <span>Sister world · Nabtih by Cypher</span>
          </span>
          <span className="text-[#FBF5EA]/70">
            Olive Oil / Food &amp; Spices / Ceramics / Homeware / Skincare
          </span>
        </div>
      </div>

      {/* Full-bleed Nabtih heritage line-pattern — real Cypher artwork */}
      <div className="w-full overflow-hidden border-b-4 border-black bg-[#F4EBDB]">
        <img
          src="https://www.bycypher.com/cdn/shop/files/NABTIH_1.jpg?width=1280"
          srcSet="https://www.bycypher.com/cdn/shop/files/NABTIH_1.jpg?width=900 900w, https://www.bycypher.com/cdn/shop/files/NABTIH_1.jpg?width=1280 1280w, https://www.bycypher.com/cdn/shop/files/NABTIH_1.jpg?width=1900 1900w"
          sizes="100vw"
          alt="Nabtih by Cypher — heritage pattern"
          className="w-full h-[120px] sm:h-[150px] md:h-[180px] object-cover object-center"
          loading="lazy"
        />
      </div>
      </>}

      <div className={embedded ? 'px-6 md:px-12 pb-20' : 'py-20 px-6 md:px-12'}>
        <div className="max-w-[1400px] mx-auto">
          {embedded && (
            <div className="mb-9 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <ArabicKicker ar="تسوّق الكل" en="The full pantry" />
                <h2 className="mt-1 font-display text-[30px] uppercase leading-none text-black md:text-[38px]">Shop all Nabtih</h2>
              </div>
            </div>
          )}
          {!embedded && <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
            <div className="lg:col-span-5 rounded-[4px] overflow-hidden border-2 border-black bg-[#E3D8C0] shadow-[4px_4px_0_rgba(0,0,0,0.9)]">
              <img
                src={cdnImg('https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png', 900)}
                srcSet={cdnSrcSet('https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png', [600, 900, 1200])}
                sizes="(max-width: 1024px) 100vw, 560px"
                alt="Nabtih by Cypher — Artisan Palestinian Olive Oil, Spices, Ceramics and Homeware"
                className="w-full h-auto object-contain"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7">
              <ArabicKicker ar="نبتة" en="Heritage pantry & home" />
              <h2 className="font-display text-[36px] md:text-[48px] text-black uppercase leading-[1.02] mb-4">
                From Farm to Your Table
              </h2>
              <p className="text-[17px] text-[#45494B] leading-[1.6] max-w-[520px]">
                Cypher&apos;s sister house. Direct from Palestinian olive groves, spice co-ops and artisan makers — oil, pantry, ceramics and home.
              </p>
            </div>
          </div>}

          {/* Quiet underline filter bar — zero pills */}
          <div className="relative mb-9">
          <div
            className="flex items-center gap-6 overflow-x-auto border-b border-black/15 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            role="tablist"
            aria-label="Filter Nabtih pantry goods"
          >
            {NABTIH_FILTERS.map(f => {
              const active = activeCat === f.match;
              return (
                <button
                  key={f.match}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCat(f.match)}
                  className={`rounded-[2px] text-[14px] font-semibold pb-3 -mb-px border-b-2 transition-colors whitespace-nowrap focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F] ${
                    active
                      ? 'border-[#E23A2E] text-black'
                      : 'border-transparent text-[#45494B] hover:text-black'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
          {/* right-edge fade — hints the tab row scrolls to more categories (mobile only) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 md:hidden"
            style={{ background: 'linear-gradient(to right, rgba(239,228,207,0), #EFE4CF 72%)' }}
          />
          </div>

          {activeCat === 'all' && leadItem ? (
            <div className="flex flex-col gap-6">
              <NabtihCard product={leadItem} wide />
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {restItems.map(product => (
                  <NabtihCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map(product => (
                <NabtihCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

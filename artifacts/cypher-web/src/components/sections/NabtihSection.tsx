import { useState } from 'react';
import { Star, ShieldCheck, Sprout } from 'lucide-react';
import { NABTIH_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { StampTag } from '@/components/RoasterStamp';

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
      className={`bg-[#FAF6EE] border border-[#231712]/12 rounded-[12px] overflow-hidden relative flex transition-colors hover:border-[#8F4B32]/45 shadow-[0_1px_2px_rgba(35,23,18,0.03)] ${
        wide ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <StampTag tone="terracotta">{product.badge}</StampTag>
        </div>
      )}

      <div
        className={`${
          wide ? 'md:w-[44%] h-[220px] md:h-auto' : 'h-[190px]'
        } bg-[#E5DDD0] overflow-hidden shrink-0 border-b ${
          wide ? 'md:border-b-0 md:border-r' : ''
        } border-[#231712]/10`}
      >
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <StampTag tone="terracotta">{product.subCategory.split('·')[0].trim()}</StampTag>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#231712] shrink-0">
            <Star size={13} strokeWidth={1.75} className="fill-[#231712] text-[#231712]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#6B645C]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className={`font-display font-bold text-[#231712] mb-1.5 leading-snug ${wide ? 'text-[26px]' : 'text-[19px]'}`}>
          {product.name}
        </h3>
        <p className="text-[13px] text-[#574E45] leading-[1.55] mb-3">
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

        <div className="mt-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[18px] font-bold text-[#231712] tabular-nums">
              {formatDhs(product.price)}
            </span>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-[#231712] text-white rounded-[8px] text-[12px] font-semibold px-4 py-2.5 hover:bg-[#3A271F] transition-colors shrink-0"
              data-testid={`button-quick-add-${product.id}`}
            >
              Add to cart
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-[#574E45] pt-2 border-t border-[#231712]/10">
            <ShieldCheck size={13} strokeWidth={1.75} className="text-[#8F4B32] shrink-0" />
            <span>Direct from Palestinian farms &amp; artisans</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function NabtihSection() {
  const [activeCat, setActiveCat] = useState('all');

  const filtered =
    activeCat === 'all'
      ? NABTIH_PRODUCTS
      : NABTIH_PRODUCTS.filter(p => p.subCategory.startsWith(activeCat));

  const [leadItem, ...restItems] = filtered;

  return (
    <section id="nabtih-world" className="bg-[#EDE6D8] border-t-2 border-[#8F4B32]">
      {/* Architectural Brand-World Separator */}
      <div className="bg-[#231712] text-[#EFE9DF] py-3 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3 text-[12px] font-stamp uppercase tracking-[.06em]">
          <span className="inline-flex items-center gap-2">
            <Sprout size={14} strokeWidth={1.75} className="text-[#C8A96E]" />
            <span>Sister world · Nabtih by Cypher</span>
          </span>
          <span className="text-[#CFC8BE]">
            Olive Oil / Food &amp; Spices / Ceramics / Homeware / Skincare
          </span>
        </div>
      </div>

      <div className="py-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Editorial Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-10">
            <div className="lg:col-span-5 rounded-[12px] overflow-hidden border border-[#231712]/15">
              <img
                src="https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png"
                alt="Nabtih by Cypher — Artisan Palestinian Olive Oil, Spices, Ceramics and Homeware"
                className="w-full h-[300px] sm:h-[340px] object-cover"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-[14px] font-medium text-[#8F4B32] mb-2">
                Nabtih heritage pantry &amp; home
              </p>
              <h2 className="font-display text-[36px] md:text-[48px] font-extrabold text-[#231712] leading-[1.06] mb-4">
                From farm to your table
              </h2>
              <p className="text-[16px] text-[#4E463E] leading-[1.7] max-w-[600px]">
                Separate from our Dubai coffee roastery, Nabtih is Cypher&apos;s dedicated heritage house — partnering directly with Palestinian olive groves, spice co-ops, Hebron ceramicists, textile weavers, and botanical soapmakers.
              </p>
            </div>
          </div>

          {/* Quiet underline category filter bar — no pills */}
          <div
            className="flex items-center gap-6 overflow-x-auto border-b border-[#231712]/12 mb-9"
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
                  className={`text-[14px] font-semibold pb-3 -mb-px border-b-2 transition-colors whitespace-nowrap ${
                    active
                      ? 'border-[#8F4B32] text-[#231712]'
                      : 'border-transparent text-[#6B645C] hover:text-[#231712]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>

          {/* Asymmetric layout when showing all: wide featured olive oil + 4-up artisan row */}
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

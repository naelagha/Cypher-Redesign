import { useState } from 'react';
import { Star, ShieldCheck, Sparkles } from 'lucide-react';
import { NABTIH_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

const NABTIH_FILTERS = [
  { label: 'All Nabtih', match: 'all' },
  { label: 'Olive Oil', match: 'Olive Oil' },
  { label: 'Food & Spices', match: 'Food & Spices' },
  { label: 'Ceramics', match: 'Ceramics' },
  { label: 'Homeware', match: 'Homeware' },
  { label: 'Skincare', match: 'Skincare' },
];

function NabtihCard({ product }: { product: SimpleProduct }) {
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
    <div
      data-testid={`card-nabtih-${product.id}`}
      className="bg-[#FBF8F2] border border-[#ddd3c2] rounded-2xl overflow-hidden group hover:shadow-[0_14px_36px_rgba(74,53,37,0.1)] hover:-translate-y-1 transition-all duration-300 relative flex flex-col"
    >
      {product.badge && (
        <span
          className={`absolute top-3 left-3 z-10 text-[11px] font-bold tracking-[.06em] px-2.5 py-1 rounded-full uppercase ${
            product.badgeTone === 'gold'
              ? 'bg-[#C8A96E] text-[#0D0D0D]'
              : product.badgeTone === 'new'
              ? 'bg-[#00B18F] text-[#0D0D0D]'
              : 'bg-[#4E5B38] text-white'
          }`}
        >
          {product.badge}
        </span>
      )}

      <div className="h-[200px] bg-[#E8DFD0] overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[12px] font-bold tracking-[.05em] uppercase text-[#5C6B43] truncate">
            {product.subCategory}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#231712] shrink-0">
            <Star size={13} className="fill-[#C8A96E] text-[#8A6828]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#6B6B6B]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="text-[19px] font-bold text-[#231712] mb-1.5 leading-snug">
          {product.name}
        </h3>
        <p className="text-[13px] text-[#5C5349] leading-[1.55] mb-3">
          {product.description}
        </p>

        {product.notes && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {product.notes.map(note => (
              <span
                key={note}
                className="text-[12px] text-[#4E5B38] bg-[#EFE9DC] border border-[#d8ceb9] px-2.5 py-0.5 rounded-full"
              >
                {note}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[18px] font-extrabold text-[#231712] tabular-nums">
              {formatDhs(product.price)}
            </span>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-[#231712] text-white rounded-lg text-[12px] font-bold tracking-[.05em] px-4 py-2.5 uppercase hover:bg-[#3A271F] transition-colors shrink-0"
              data-testid={`button-quick-add-${product.id}`}
            >
              ADD TO CART
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#5C5349] pt-2 border-t border-[#e8dfd0]">
            <ShieldCheck size={13} className="text-[#4E5B38] shrink-0" />
            <span>Direct from Palestinian farms &amp; artisans</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NabtihSection() {
  const [activeCat, setActiveCat] = useState('all');

  const filtered =
    activeCat === 'all'
      ? NABTIH_PRODUCTS
      : NABTIH_PRODUCTS.filter(p => p.subCategory.startsWith(activeCat));

  return (
    <section id="nabtih-world" className="bg-[#EFE8DC] border-t-4 border-[#4E5B38]">
      {/* Architectural Brand-World Separator Banner */}
      <div className="bg-[#2B3320] text-[#F4EFE6] py-3.5 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto flex flex-wrap items-center justify-between gap-3 text-[12px] font-bold tracking-[.12em] uppercase">
          <span className="inline-flex items-center gap-2">
            <Sparkles size={14} className="text-[#C8A96E]" />
            A Distinct Sister World · Nabtih by Cypher
          </span>
          <span className="text-[#D4CCB8]">
            Olive Oil · Food &amp; Spices · Ceramics · Homeware · Skincare
          </span>
        </div>
      </div>

      <div className="py-20 px-6 md:px-12">
        <div className="max-w-[1400px] mx-auto">
          {/* Editorial Intro */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center mb-14">
            <div className="lg:col-span-5 rounded-2xl overflow-hidden border border-[#d6cbb8] shadow-sm">
              <img
                src="https://www.bycypher.com/cdn/shop/files/NEW_NABTIH_WEBSITE_BANNER_1.png"
                alt="Nabtih by Cypher — Artisan Palestinian Olive Oil, Spices, Ceramics and Homeware"
                className="w-full h-[320px] sm:h-[380px] object-cover"
                loading="lazy"
              />
            </div>

            <div className="lg:col-span-7">
              <p className="text-[12px] font-bold tracking-[.14em] uppercase text-[#4E5B38] mb-3">
                Nabtih Heritage Pantry &amp; Home
              </p>
              <h2 className="text-[36px] md:text-[48px] font-bold text-[#231712] leading-[1.1] mb-4">
                From Farm to <em className="text-[#8F4B32] italic">Your Table</em>
              </h2>
              <p className="text-[16px] text-[#4E463E] leading-[1.7] mb-6 max-w-[600px]">
                Separate from our Dubai coffee roastery, Nabtih is Cypher&apos;s dedicated heritage house — partnering directly with Palestinian olive groves, spice co-ops, Hebron ceramicists, textile weavers, and botanical soapmakers.
              </p>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {NABTIH_FILTERS.map(f => (
                  <button
                    key={f.match}
                    type="button"
                    onClick={() => setActiveCat(f.match)}
                    className={`text-[12px] font-bold tracking-[.05em] uppercase px-4 py-2 rounded-full border transition-colors ${
                      activeCat === f.match
                        ? 'bg-[#231712] border-[#231712] text-white'
                        : 'bg-[#FBF8F2] border-[#d3c8b4] text-[#4A4239] hover:border-[#231712]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Nabtih Quick-Add Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
            {filtered.map(product => (
              <NabtihCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

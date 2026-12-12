import { useState } from 'react';
import { Star, Leaf, ShieldCheck } from 'lucide-react';
import { TEA_MATCHA_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

function TeaCard({ product }: { product: SimpleProduct }) {
  const { addItem } = useCart();
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] ?? '');

  const optionMultiplier = selectedOption.includes('100g') || selectedOption.includes('150g') || selectedOption.includes('120g') ? 1.85 : 1;
  const price = Math.round(product.price * optionMultiplier);

  const handleQuickAdd = () => {
    addItem({
      key: `${product.id}-${selectedOption}`,
      productId: product.id,
      name: product.name,
      image: product.img,
      unitPrice: price,
      variantLabel: selectedOption || product.subCategory,
      category: 'tea',
    });
  };

  return (
    <div
      data-testid={`card-tea-${product.id}`}
      className="bg-white border border-[#e3eae4] rounded-2xl overflow-hidden group hover:shadow-[0_12px_36px_rgba(0,0,0,0.08)] hover:-translate-y-1 transition-all duration-300 relative flex flex-col"
    >
      {product.badge && (
        <div
          className={`absolute top-3 left-3 z-10 text-[11px] font-bold tracking-[.06em] px-2.5 py-1 rounded-full uppercase ${
            product.badgeTone === 'best'
              ? 'bg-[#231712] text-white'
              : product.badgeTone === 'gold'
              ? 'bg-[#C8A96E] text-[#0D0D0D]'
              : 'bg-[#00B18F] text-[#0D0D0D]'
          }`}
        >
          {product.badge}
        </div>
      )}

      <div className="h-[200px] bg-[#EEF3EE] overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[12px] font-bold tracking-[.05em] uppercase text-[#007A62] truncate">
            {product.subCategory}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#0D0D0D] shrink-0">
            <Star size={13} className="fill-[#C8A96E] text-[#8A6828]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#6B6B6B]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="text-[20px] font-bold text-[#0D0D0D] mb-1.5 leading-snug">
          {product.name}
        </h3>

        {product.notes && (
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {product.notes.map(note => (
              <span
                key={note}
                className="text-[12px] text-[#354A3E] bg-[#EEF3EE] border border-[#d6e2d8] px-2.5 py-0.5 rounded-full"
              >
                {note}
              </span>
            ))}
          </div>
        )}

        {product.options && (
          <div className="grid grid-cols-2 gap-1.5 mb-4 pt-2.5 border-t border-[#eef2ee]">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(opt)}
                className={`text-[12px] font-bold py-1.5 px-2 rounded-md border transition-colors ${
                  selectedOption === opt
                    ? 'bg-[#231712] border-[#231712] text-white'
                    : 'bg-white border-[#d6ded7] text-[#4A4742] hover:border-[#231712]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[18px] font-extrabold text-[#0D0D0D] tabular-nums">
              {formatDhs(price)}
            </span>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-[#231712] text-white rounded-lg text-[12px] font-bold tracking-[.05em] px-4 py-2.5 uppercase hover:bg-[#3A271F] transition-colors"
              data-testid={`button-quick-add-${product.id}`}
            >
              ADD TO CART
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#555] pt-2 border-t border-[#f0f3f0]">
            <ShieldCheck size={13} className="text-[#007A62] shrink-0" />
            <span>Single-estate loose leaf · Air-sealed freshness</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TeaMatchaSection() {
  return (
    <section
      id="tea-matcha"
      className="bg-[#F5F8F5] py-20 px-6 md:px-12 border-t border-b border-[#e3eae4]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[.12em] uppercase text-[#007A62] mb-2">
              <Leaf size={14} />
              <span>New Category · Direct Harvest</span>
            </div>
            <h2 className="text-[36px] md:text-[42px] font-bold text-[#0D0D0D] leading-tight">
              Teas &amp; <em className="text-[#007A62] italic">Matcha</em>
            </h2>
            <p className="text-[15px] text-[#555] mt-2 max-w-[540px]">
              High-mountain oolongs, aromatic yuzu black tea, and first-harvest ceremonial Uji matcha — curated with the same rigor as our specialty coffee.
            </p>
          </div>
          <a
            href="#tea-matcha"
            className="text-[13px] font-bold tracking-[.06em] text-[#007A62] hover:text-[#231712] uppercase shrink-0"
          >
            EXPLORE ALL TEAS →
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TEA_MATCHA_PRODUCTS.map(product => (
            <TeaCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

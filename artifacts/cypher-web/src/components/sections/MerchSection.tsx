import { useState } from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { MERCH_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { StampTag } from '@/components/RoasterStamp';

function MerchCard({ product }: { product: SimpleProduct }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.options?.[1] ?? 'M');

  const handleQuickAdd = () => {
    addItem({
      key: `${product.id}-${size}`,
      productId: product.id,
      name: product.name,
      image: product.img,
      unitPrice: product.price,
      variantLabel: `Size ${size}`,
      category: 'merch',
    });
  };

  return (
    <article
      data-testid={`card-merch-${product.id}`}
      className="bg-[#1B1815] border border-white/10 rounded-[12px] overflow-hidden flex flex-col hover:border-white/25 transition-colors"
    >
      <div className="relative h-[220px] bg-[#221F1B] p-4 flex items-center justify-center border-b border-white/8">
        {product.badge && (
          <div className="absolute top-3 left-3">
            <StampTag tone="dark">{product.badge}</StampTag>
          </div>
        )}
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-stamp text-[11px] text-[#A8A196] truncate">
            {product.subCategory}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#FAF8F4] shrink-0">
            <Star size={12} strokeWidth={1.75} className="fill-[#FAF8F4] text-[#FAF8F4]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="font-display text-[19px] font-bold text-[#FAF8F4] mb-3.5">
          {product.name}
        </h3>

        {product.options && (
          <div className="grid grid-cols-4 gap-1.5 mb-4">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSize(opt)}
                className={`text-[12px] font-semibold py-1.5 rounded-[6px] border transition-colors ${
                  size === opt
                    ? 'bg-[#FAF8F4] border-[#FAF8F4] text-[#141210]'
                    : 'bg-transparent border-white/18 text-[#CFC8BE] hover:border-white/45'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-white/10">
          <span className="text-[17px] font-bold text-[#FAF8F4] tabular-nums">
            {formatDhs(product.price)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="bg-[#00B18F] text-[#141210] text-[12px] font-semibold px-4 py-2 rounded-[8px] hover:bg-[#00C9A2] transition-colors"
            data-testid={`button-quick-add-${product.id}`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

export default function MerchSection() {
  return (
    <section id="merch" className="bg-[#141210] py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[14px] font-medium text-[#A8A196] mb-1.5">
              Cypher merch
            </p>
            <h2 className="font-display text-[36px] md:text-[44px] font-extrabold text-[#FAF8F4] leading-[1.08] mb-3">
              Wear the culture
            </h2>
            <p className="text-[15px] text-[#B8B2A8] leading-[1.65] max-w-[540px]">
              Limited-run heavyweight apparel made for the specialty coffee community. Pick your size and add straight to your bag.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-[#B8B2A8]">
            <ShieldCheck size={16} strokeWidth={1.75} className="text-[#FAF8F4] shrink-0" />
            <span>Free UAE exchanges · Ships worldwide</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MERCH_PRODUCTS.map(product => (
            <MerchCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

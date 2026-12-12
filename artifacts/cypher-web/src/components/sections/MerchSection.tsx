import { useState } from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { MERCH_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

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
    <div
      data-testid={`card-merch-${product.id}`}
      className="bg-[#161616] border border-white/10 rounded-2xl overflow-hidden flex flex-col hover:border-[#C8A96E]/50 transition-colors"
    >
      <div className="relative h-[220px] bg-[#1f1f1f] p-4 flex items-center justify-center">
        {product.badge && (
          <span
            className={`absolute top-3 left-3 text-[11px] font-bold tracking-[.06em] px-2.5 py-1 rounded-full uppercase ${
              product.badgeTone === 'best'
                ? 'bg-[#00B18F] text-[#0D0D0D]'
                : 'bg-[#C8A96E] text-[#0D0D0D]'
            }`}
          >
            {product.badge}
          </span>
        )}
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[12px] text-[#B8B4AE] truncate">{product.subCategory}</span>
          <span className="inline-flex items-center gap-1 text-[12px] font-bold text-white shrink-0">
            <Star size={12} className="fill-[#C8A96E] text-[#C8A96E]" />
            {product.rating.toFixed(1)}
          </span>
        </div>

        <h3 className="text-[18px] font-bold text-white mb-3">{product.name}</h3>

        {product.options && (
          <div className="grid grid-cols-4 gap-1.5 mb-4">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSize(opt)}
                className={`text-[12px] font-bold py-1.5 rounded-md border transition-colors ${
                  size === opt
                    ? 'bg-white border-white text-[#0D0D0D]'
                    : 'bg-transparent border-white/20 text-[#D4D0C8] hover:border-white/50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-2 border-t border-white/10">
          <span className="text-[17px] font-extrabold text-white tabular-nums">
            {formatDhs(product.price)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="bg-[#00B18F] text-[#0D0D0D] text-[12px] font-bold tracking-[.06em] uppercase px-4 py-2 rounded-lg hover:bg-[#00C9A2] transition-colors"
            data-testid={`button-quick-add-${product.id}`}
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

export default function MerchSection() {
  return (
    <section id="merch" className="bg-[#0D0D0D] py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[12px] font-bold tracking-[.12em] uppercase text-[#C8A96E] mb-3">
              Cypher Merch
            </p>
            <h2 className="text-[36px] md:text-[44px] font-bold text-white leading-[1.1] mb-3">
              Wear the <em className="text-[#C8A96E] italic">Culture</em>
            </h2>
            <p className="text-[15px] text-[#B8B4AE] leading-[1.7] max-w-[540px]">
              Limited-run heavyweight apparel made for the specialty coffee community. Select your size and add straight to your bag.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-[#B8B4AE]">
            <ShieldCheck size={16} className="text-[#00B18F] shrink-0" />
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

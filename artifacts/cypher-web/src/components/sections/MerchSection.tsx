import { useState } from 'react';
import { cdnImg, cdnSrcSet } from '@/lib/img';
import { Star, ShieldCheck } from 'lucide-react';
import { MERCH_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { StampTag, ArabicKicker } from '@/components/RoasterStamp';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';

function MerchCard({ product }: { product: SimpleProduct }) {
  const { addItem } = useCart();
  const [size, setSize] = useState(product.options?.[1] ?? 'M');
  const isPhoto = /\.jpe?g(\?|$)/i.test(product.img);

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
      className="bg-[#181A1B] border border-white/12 rounded-[4px] overflow-hidden flex flex-col hover:border-white/30 transition-colors"
    >
      <div className="relative h-[220px] bg-[#26292B] overflow-hidden flex items-center justify-center border-b border-white/10">
        {!isPhoto && <ProductStage accent={stageAccentFor(product.id)} tone="dark" />}
        {product.badge && (
          <div className="absolute top-3 left-3 z-20">
            <StampTag tone={product.badgeTone === 'best' ? 'gold' : 'purple'}>
              {product.badge}
            </StampTag>
          </div>
        )}
        <img
          src={cdnImg(product.img, 480)}
          srcSet={cdnSrcSet(product.img, [240, 360, 480])}
          sizes="(max-width: 640px) 90vw, 280px"
          alt={product.name}
          className={
            isPhoto
              ? 'w-full h-full object-cover relative z-10'
              : 'w-full h-full object-contain relative z-10 p-4 drop-shadow-[0_6px_12px_rgba(0,0,0,0.4)]'
          }
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1.5">
          <span className="font-stamp text-[11px] text-[#868785] truncate">
            {product.subCategory}
          </span>
        </div>

        <h3 className="font-display text-[18px] text-[#FBF5EA] uppercase mb-3.5">
          {product.name}
        </h3>

        {product.options && (
          <div className="grid grid-cols-4 gap-1.5 mb-4">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSize(opt)}
                className={`text-[12px] font-semibold py-1.5 rounded-[3px] border transition-colors ${
                  size === opt
                    ? 'bg-[#FBF5EA] border-[#FBF5EA] text-black'
                    : 'bg-transparent border-white/20 text-[#FBF5EA]/80 hover:border-white/50'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2 pt-3 border-t border-white/10">
          <span className="text-[17px] font-bold text-[#FBF5EA] tabular-nums">
            {formatDhs(product.price)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="bg-[#00B18F] text-black text-[12px] font-semibold px-4 py-2 rounded-[3px] hover:bg-[#00B18F]/90 transition-colors"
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
    <section id="merch" className="bg-[#202223] py-20 px-6 md:px-12 border-b border-white/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <ArabicKicker ar="ملابس سايفر" en="Limited-run apparel" dark />
            <h2 className="font-display text-[36px] md:text-[44px] text-[#FBF5EA] uppercase leading-[1.04] mb-3">
              Wear the Culture
            </h2>
            <p className="text-[15px] text-[#FBF5EA]/75 leading-[1.65] max-w-[540px]">
              Heavyweight screen-printed apparel made for the specialty coffee community. Pick your size and add straight to your bag.
            </p>
          </div>
          <div className="flex items-center gap-2 text-[13px] text-[#FBF5EA]/75">
            <ShieldCheck size={16} strokeWidth={1.75} className="text-[#00B18F] shrink-0" />
            <span>Free UAE exchanges · Ships worldwide</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MERCH_PRODUCTS.slice(0, 9).map(product => (
            <MerchCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

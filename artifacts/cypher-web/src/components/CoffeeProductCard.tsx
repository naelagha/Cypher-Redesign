import { useState } from 'react';
import { Star, ShieldCheck, Repeat } from 'lucide-react';
import {
  CoffeeProduct,
  GRIND_OPTIONS,
  WEIGHT_OPTIONS,
  GrindOption,
  WeightOption,
  formatDhs,
} from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

interface CoffeeProductCardProps {
  product: CoffeeProduct;
  featured?: boolean;
}

function getBadgeClasses(tone: CoffeeProduct['badgeTone']) {
  switch (tone) {
    case 'best':
      return 'bg-[#231712] text-white';
    case 'new':
      return 'bg-[#00B18F] text-[#0D0D0D]';
    case 'green':
      return 'bg-[#00B18F] text-[#0D0D0D]';
    case 'gold':
      return 'bg-[#C8A96E] text-[#0D0D0D]';
    case 'dark':
    default:
      return 'bg-[#231712] text-white';
  }
}

export default function CoffeeProductCard({ product, featured = false }: CoffeeProductCardProps) {
  const { addItem } = useCart();
  const [weight, setWeight] = useState<WeightOption>('250g');
  const [grind, setGrind] = useState<GrindOption>('Whole Bean');
  const [isSubscribe, setIsSubscribe] = useState(false);

  const weightObj = WEIGHT_OPTIONS.find(w => w.id === weight) ?? WEIGHT_OPTIONS[0];
  const basePrice = Math.round(product.basePrice250g * weightObj.multiplier);
  const finalPrice = isSubscribe ? Number((basePrice * 0.9).toFixed(2)) : basePrice;

  const handleAdd = () => {
    const key = `${product.id}-${weight}-${grind}-${isSubscribe ? 'sub' : 'once'}`;
    addItem({
      key,
      productId: product.id,
      name: product.name,
      image: product.img,
      unitPrice: finalPrice,
      variantLabel: `${weight} · ${grind}`,
      isSubscription: isSubscribe,
      category: 'coffee',
    });
  };

  return (
    <div
      data-testid={`card-product-${product.id}`}
      className={`bg-white rounded-2xl overflow-hidden group transition-all duration-300 relative flex flex-col ${
        featured
          ? 'border-2 border-[#231712]/15 shadow-[0_10px_34px_rgba(35,23,18,0.08)] hover:shadow-[0_16px_44px_rgba(35,23,18,0.14)]'
          : 'border border-[#eae6df] hover:shadow-[0_12px_36px_rgba(0,0,0,0.09)]'
      } hover:-translate-y-1`}
    >
      {product.badge && (
        <div
          className={`absolute top-3 left-3 z-10 text-[11px] font-bold tracking-[.06em] px-2.5 py-1 rounded-full uppercase ${getBadgeClasses(
            product.badgeTone
          )}`}
        >
          {product.badge}
        </div>
      )}

      <div
        className={`${
          featured ? 'h-[230px]' : 'h-[195px]'
        } bg-[#F7F4EF] p-4 flex items-center justify-center relative`}
      >
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Origin + Rating row */}
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[12px] font-bold tracking-[.05em] uppercase text-[#6B6B6B] truncate">
            {product.origin}
          </span>
          <span
            className="inline-flex items-center gap-1 text-[12px] font-bold text-[#0D0D0D] shrink-0"
            aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
          >
            <Star size={13} className="fill-[#C8A96E] text-[#8A6828]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#6B6B6B]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="text-[20px] font-bold text-[#0D0D0D] mb-0.5 leading-snug">
          {product.name}
        </h3>
        <div className="text-[13px] text-[#6B6B6B] mb-2.5">{product.process}</div>

        {/* Flavour notes */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {product.notes.map(note => (
            <span
              key={note}
              className="text-[12px] text-[#4A4742] bg-[#F7F4EF] border border-[#e0dbd3] px-2.5 py-0.5 rounded-full"
            >
              {note}
            </span>
          ))}
        </div>

        {/* Inline options: Weight + Grind */}
        <div className="grid grid-cols-2 gap-2 mb-2.5 pt-2.5 border-t border-[#f0ede8]">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[.05em] text-[#6B6B6B] mb-1">
              Weight
            </span>
            <div className="grid grid-cols-2 gap-1">
              {WEIGHT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWeight(opt.id)}
                  className={`text-[12px] font-bold py-1.5 rounded-md border transition-colors ${
                    weight === opt.id
                      ? 'bg-[#231712] border-[#231712] text-white'
                      : 'bg-white border-[#dcd7cf] text-[#4A4742] hover:border-[#231712]'
                  }`}
                  data-testid={`weight-${product.id}-${opt.id}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor={`grind-${product.id}-${featured ? 'feat' : 'grid'}`}
              className="block text-[11px] font-bold uppercase tracking-[.05em] text-[#6B6B6B] mb-1"
            >
              Grind
            </label>
            <select
              id={`grind-${product.id}-${featured ? 'feat' : 'grid'}`}
              value={grind}
              onChange={e => setGrind(e.target.value as GrindOption)}
              className="w-full text-[12px] font-semibold text-[#0D0D0D] bg-white border border-[#dcd7cf] rounded-md px-2 py-1.5 outline-none focus:border-[#231712]"
              data-testid={`grind-${product.id}`}
            >
              {GRIND_OPTIONS.map(g => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* One-time vs Subscribe & Save 10% toggle */}
        <div className="grid grid-cols-2 gap-1 bg-[#F7F4EF] p-1 rounded-lg mb-3.5 border border-[#e8e4de]">
          <button
            type="button"
            onClick={() => setIsSubscribe(false)}
            className={`text-[12px] font-bold py-1.5 px-2 rounded-md transition-colors ${
              !isSubscribe
                ? 'bg-white text-[#0D0D0D] shadow-xs'
                : 'text-[#555] hover:text-[#0D0D0D]'
            }`}
            data-testid={`once-${product.id}`}
          >
            One-time
          </button>
          <button
            type="button"
            onClick={() => setIsSubscribe(true)}
            className={`text-[12px] font-bold py-1.5 px-2 rounded-md transition-colors inline-flex items-center justify-center gap-1 ${
              isSubscribe
                ? 'bg-[#00B18F] text-[#0D0D0D] shadow-xs'
                : 'text-[#555] hover:text-[#0D0D0D]'
            }`}
            data-testid={`sub-${product.id}`}
          >
            <Repeat size={12} />
            Save 10%
          </button>
        </div>

        {/* Price + Quick Add */}
        <div className="mt-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div>
              <div className="text-[18px] font-extrabold text-[#0D0D0D] tabular-nums leading-tight">
                {formatDhs(finalPrice)}
              </div>
              {isSubscribe && (
                <div className="text-[12px] text-[#6B6B6B] line-through tabular-nums">
                  {formatDhs(basePrice)}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="bg-[#231712] text-white rounded-lg text-[12px] font-bold tracking-[.05em] px-4 py-2.5 uppercase hover:bg-[#3A271F] transition-colors shrink-0"
              data-testid={`button-add-to-cart-${product.id}`}
            >
              {isSubscribe ? 'SUBSCRIBE + ADD' : 'ADD TO CART'}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11px] text-[#555] pt-2 border-t border-[#f4f1ec]">
            <ShieldCheck size={13} className="text-[#007A62] shrink-0" />
            <span>Freshly roasted to order · Direct trade certified</span>
          </div>
        </div>
      </div>
    </div>
  );
}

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
import { RoasterStamp, StampTag } from '@/components/RoasterStamp';

interface CoffeeProductCardProps {
  product: CoffeeProduct;
  variant?: 'default' | 'hero' | 'compact';
}

export default function CoffeeProductCard({
  product,
  variant = 'default',
}: CoffeeProductCardProps) {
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

  const badgeTone =
    product.badgeTone === 'new' || product.badgeTone === 'green'
      ? 'accent'
      : product.badgeTone === 'best'
      ? 'ink'
      : 'muted';

  if (variant === 'hero') {
    return (
      <article
        data-testid={`card-product-${product.id}`}
        className="bg-[#FAF8F4] border border-[#231712]/12 rounded-[12px] overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-[0_1px_3px_rgba(35,23,18,0.04)]"
      >
        <div className="md:col-span-5 bg-[#EFE9DF] p-6 sm:p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-[#231712]/10 min-h-[280px]">
          {product.badge && (
            <div className="absolute top-4 left-4">
              <StampTag tone={badgeTone}>{product.badge}</StampTag>
            </div>
          )}
          <img
            src={product.img}
            alt={product.name}
            className="w-full max-w-[230px] h-[240px] object-contain"
            loading="lazy"
          />
          <div className="mt-4">
            <RoasterStamp origin={product.origin} process={product.process} />
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[13px] font-medium text-[#6B645C]">
              Featured roaster&apos;s pick
            </span>
            <span
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#231712]"
              aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
            >
              <Star size={14} strokeWidth={1.75} className="fill-[#231712] text-[#231712]" />
              {product.rating.toFixed(1)}
              <span className="font-normal text-[#6B645C]">({product.reviewCount})</span>
            </span>
          </div>

          <h3 className="font-display text-[30px] sm:text-[34px] font-extrabold text-[#231712] leading-[1.08] mb-2">
            {product.name}
          </h3>
          <p className="text-[14px] text-[#574E45] leading-[1.6] mb-4">
            {product.process} — small-batch roasted to order at our Dubai roastery and sealed within hours of cooling.
          </p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {product.notes.map(note => (
              <StampTag key={note} tone="muted">
                {note}
              </StampTag>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 pt-4 border-t border-[#231712]/10">
            <div>
              <span className="block text-[12px] font-medium text-[#6B645C] mb-1.5">
                Bag weight
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {WEIGHT_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWeight(opt.id)}
                    className={`text-[13px] font-semibold py-2 rounded-[8px] border transition-colors ${
                      weight === opt.id
                        ? 'bg-[#231712] border-[#231712] text-white'
                        : 'bg-white border-[#231712]/18 text-[#231712] hover:border-[#231712]'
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
                htmlFor={`grind-${product.id}-hero`}
                className="block text-[12px] font-medium text-[#6B645C] mb-1.5"
              >
                Grind profile
              </label>
              <select
                id={`grind-${product.id}-hero`}
                value={grind}
                onChange={e => setGrind(e.target.value as GrindOption)}
                className="w-full text-[13px] font-medium text-[#231712] bg-white border border-[#231712]/18 rounded-[8px] px-3 py-2 outline-none focus:border-[#231712]"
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

          <div className="grid grid-cols-2 gap-1 bg-[#EFE9DF] p-1 rounded-[8px] mb-5 border border-[#231712]/10">
            <button
              type="button"
              onClick={() => setIsSubscribe(false)}
              className={`text-[13px] font-semibold py-1.5 px-2.5 rounded-[6px] transition-colors ${
                !isSubscribe
                  ? 'bg-white text-[#231712] border border-[#231712]/12'
                  : 'text-[#574E45] hover:text-[#231712]'
              }`}
              data-testid={`once-${product.id}`}
            >
              One-time purchase
            </button>
            <button
              type="button"
              onClick={() => setIsSubscribe(true)}
              className={`text-[13px] font-semibold py-1.5 px-2.5 rounded-[6px] transition-colors inline-flex items-center justify-center gap-1.5 ${
                isSubscribe
                  ? 'bg-[#007A62] text-white'
                  : 'text-[#574E45] hover:text-[#231712]'
              }`}
              data-testid={`sub-${product.id}`}
            >
              <Repeat size={13} strokeWidth={1.75} />
              Subscribe &amp; save 10%
            </button>
          </div>

          <div className="mt-auto">
            <div className="flex items-center justify-between gap-3 mb-2.5">
              <div>
                <div className="text-[22px] font-bold text-[#231712] tabular-nums leading-tight">
                  {formatDhs(finalPrice)}
                </div>
                {isSubscribe && (
                  <div className="text-[12px] text-[#6B645C] line-through tabular-nums">
                    {formatDhs(basePrice)}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="bg-[#231712] text-white rounded-[8px] text-[13px] font-semibold px-6 py-3 hover:bg-[#3A271F] transition-colors shrink-0"
                data-testid={`button-add-to-cart-${product.id}`}
              >
                {isSubscribe ? 'Subscribe & add to cart' : 'Add to cart'}
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[12px] text-[#574E45] pt-2.5 border-t border-[#231712]/10">
              <ShieldCheck size={14} strokeWidth={1.75} className="text-[#231712] shrink-0" />
              <span>Freshly roasted to order · Direct trade certified</span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article
      data-testid={`card-product-${product.id}`}
      className="bg-[#FAF8F4] border border-[#231712]/10 rounded-[12px] overflow-hidden relative flex flex-col transition-colors hover:border-[#231712]/28 shadow-[0_1px_2px_rgba(35,23,18,0.03)]"
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <StampTag tone={badgeTone}>{product.badge}</StampTag>
        </div>
      )}

      <div
        className={`${
          variant === 'compact' ? 'h-[160px]' : 'h-[195px]'
        } bg-[#EFE9DF] p-4 flex items-center justify-center border-b border-[#231712]/8`}
      >
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Signature Decypher Roaster Stamp + Rating */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
          <RoasterStamp origin={product.origin} process={product.process} />
          <span
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#231712] shrink-0"
            aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
          >
            <Star size={13} strokeWidth={1.75} className="fill-[#231712] text-[#231712]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#6B645C]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="font-display text-[21px] font-bold text-[#231712] mb-2 leading-snug">
          {product.name}
        </h3>

        {/* Squared flavour-note stamps */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {product.notes.map(note => (
            <StampTag key={note} tone="muted">
              {note}
            </StampTag>
          ))}
        </div>

        {/* Inline options: Weight + Grind */}
        <div className="grid grid-cols-2 gap-2 mb-2.5 pt-3 border-t border-[#231712]/8">
          <div>
            <span className="block text-[12px] font-medium text-[#6B645C] mb-1">
              Weight
            </span>
            <div className="grid grid-cols-2 gap-1">
              {WEIGHT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWeight(opt.id)}
                  className={`text-[12px] font-semibold py-1.5 rounded-[6px] border transition-colors ${
                    weight === opt.id
                      ? 'bg-[#231712] border-[#231712] text-white'
                      : 'bg-white border-[#231712]/16 text-[#4A423B] hover:border-[#231712]'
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
              htmlFor={`grind-${product.id}-${variant}`}
              className="block text-[12px] font-medium text-[#6B645C] mb-1"
            >
              Grind
            </label>
            <select
              id={`grind-${product.id}-${variant}`}
              value={grind}
              onChange={e => setGrind(e.target.value as GrindOption)}
              className="w-full text-[12px] font-medium text-[#231712] bg-white border border-[#231712]/16 rounded-[6px] px-2 py-1.5 outline-none focus:border-[#231712]"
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

        {/* One-time vs Subscribe & Save 10% segmented control */}
        <div className="grid grid-cols-2 gap-1 bg-[#EFE9DF] p-1 rounded-[8px] mb-3.5 border border-[#231712]/8">
          <button
            type="button"
            onClick={() => setIsSubscribe(false)}
            className={`text-[12px] font-semibold py-1.5 px-2 rounded-[6px] transition-colors ${
              !isSubscribe
                ? 'bg-white text-[#231712] border border-[#231712]/12'
                : 'text-[#574E45] hover:text-[#231712]'
            }`}
            data-testid={`once-${product.id}`}
          >
            One-time
          </button>
          <button
            type="button"
            onClick={() => setIsSubscribe(true)}
            className={`text-[12px] font-semibold py-1.5 px-2 rounded-[6px] transition-colors inline-flex items-center justify-center gap-1 ${
              isSubscribe
                ? 'bg-[#007A62] text-white'
                : 'text-[#574E45] hover:text-[#231712]'
            }`}
            data-testid={`sub-${product.id}`}
          >
            <Repeat size={12} strokeWidth={1.75} />
            Save 10%
          </button>
        </div>

        {/* Price + Quick Add */}
        <div className="mt-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div>
              <div className="text-[18px] font-bold text-[#231712] tabular-nums leading-tight">
                {formatDhs(finalPrice)}
              </div>
              {isSubscribe && (
                <div className="text-[12px] text-[#6B645C] line-through tabular-nums">
                  {formatDhs(basePrice)}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="bg-[#231712] text-white rounded-[8px] text-[12px] font-semibold px-4 py-2.5 hover:bg-[#3A271F] transition-colors shrink-0"
              data-testid={`button-add-to-cart-${product.id}`}
            >
              {isSubscribe ? 'Subscribe + Add' : 'Add to cart'}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11.5px] text-[#574E45] pt-2 border-t border-[#231712]/8">
            <ShieldCheck size={13} strokeWidth={1.75} className="text-[#231712] shrink-0" />
            <span>Freshly roasted to order · Direct trade</span>
          </div>
        </div>
      </div>
    </article>
  );
}

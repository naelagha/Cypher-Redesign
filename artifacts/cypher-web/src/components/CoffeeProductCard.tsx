import { useState } from 'react';
import { Link } from 'wouter';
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
import { ProductStage, stageAccentFor } from '@/components/ProductStage';
import { flavourColor } from '@/lib/originFlavour';

interface CoffeeProductCardProps {
  product: CoffeeProduct;
  variant?: 'default' | 'hero' | 'compact';
  blockAccent?: 'green' | 'cobalt' | 'none';
}

const GRIND_SHORT: Record<GrindOption, string> = {
  'Whole Bean': 'Whole',
  'Espresso': 'Espresso',
  'Pour Over / V60': 'V60',
  'French Press': 'French',
  'Aeropress': 'Aero',
};

function grindTestId(value: GrindOption): string {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

function mapBadgeTone(tone: CoffeeProduct['badgeTone']): 'ink' | 'cherry' | 'gold' | 'green' | 'purple' {
  switch (tone) {
    case 'new':
      return 'cherry';
    case 'green':
      return 'green';
    case 'gold':
      return 'gold';
    case 'best':
    case 'dark':
    default:
      return 'ink';
  }
}

export default function CoffeeProductCard({
  product,
  variant = 'default',
  blockAccent = 'none',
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

  const badgeTone = mapBadgeTone(product.badgeTone);
  const productPath = `/coffee/${product.id.replace(/^coffee-/, '')}`;

  if (variant === 'hero') {
    const posterBg = blockAccent === 'cobalt' ? '#334FB4' : '#00B18F';
    return (
      <article
        data-testid={`card-product-${product.id}`}
        className="bg-[#FBF5EA] border border-black/15 rounded-[4px] overflow-hidden grid grid-cols-1 md:grid-cols-12"
      >
        {/* Flat saturated colour block with diagonal gold poster stripe */}
        <div
          className="md:col-span-5 p-6 sm:p-8 flex flex-col items-center justify-center relative border-b md:border-b-0 md:border-r border-black/15 min-h-[290px] overflow-hidden"
          style={{ backgroundColor: posterBg }}
        >
          <ProductStage accent="#F6B50B" tone="dark" />
          {product.badge && (
            <div className="absolute top-4 left-4 z-10">
              <StampTag tone={badgeTone}>{product.badge}</StampTag>
            </div>
          )}
          <Link
            href={productPath}
            aria-label={`View ${product.name} coffee details`}
            data-testid={`link-product-image-${product.id}`}
            className="relative z-10"
          >
            <img
              src={product.img}
              alt={product.name}
              className="w-full max-w-[215px] h-[235px] object-contain transition-transform duration-300 hover:scale-[1.03] drop-shadow-[0_10px_16px_rgba(0,0,0,0.28)]"
              loading="lazy"
            />
          </Link>
          <div className="relative z-10 mt-4">
            <RoasterStamp origin={product.origin} process={product.process} />
          </div>
        </div>

        <div className="md:col-span-7 p-6 sm:p-7 flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-stamp text-[11px] font-semibold uppercase tracking-[0.06em] text-[#334FB4]">
              #1 Roaster&apos;s Pick
            </span>
            <span
              className="inline-flex items-center gap-1 text-[13px] font-semibold text-black"
              aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
            >
              <Star size={14} strokeWidth={1.75} className="fill-black text-black" />
              {product.rating.toFixed(1)}
              <span className="font-normal text-[#45494B]">({product.reviewCount})</span>
            </span>
          </div>

          <h3 className="font-display text-[30px] sm:text-[34px] text-black uppercase leading-[1.04] mb-2">
            <Link
              href={productPath}
              data-testid={`link-product-name-${product.id}`}
              className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-[#334FB4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334FB4]"
            >
              {product.name}
            </Link>
          </h3>
          <p className="text-[14px] text-[#45494B] leading-[1.6] mb-4">
            {product.process} — small-batch roasted to order at our Dubai roastery and sealed within hours of cooling.
          </p>

          <div className="flex flex-wrap gap-1.5 mb-5">
            {product.notes.map(note => (
              <StampTag key={note} tone="muted" dotColor={flavourColor(note)}>
                {note}
              </StampTag>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-3 pt-4 border-t border-black/10">
            <div>
              <span className="block text-[12px] font-semibold text-[#45494B] mb-1.5">
                Bag weight
              </span>
              <div className="grid grid-cols-2 gap-1.5">
                {WEIGHT_OPTIONS.map(opt => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWeight(opt.id)}
                    className={`text-[13px] font-semibold py-2 rounded-[3px] border transition-colors ${
                      weight === opt.id
                        ? 'bg-black border-black text-white'
                        : 'bg-white border-black/18 text-black hover:border-black'
                    }`}
                    data-testid={`weight-${product.id}-${opt.id}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-[12px] font-semibold text-[#45494B] mb-1.5">
                Grind profile
              </span>
              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Grind profile">
                {GRIND_OPTIONS.map(g => (
                  <button
                    key={g}
                    type="button"
                    aria-pressed={grind === g}
                    onClick={() => setGrind(g)}
                    className={`text-[12px] font-semibold px-2.5 py-1.5 rounded-[3px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] ${
                      grind === g
                        ? 'bg-black border-black text-white'
                        : 'bg-white border-black/18 text-black hover:border-black'
                    }`}
                    data-testid={`grind-${product.id}-${grindTestId(g)}`}
                  >
                    {GRIND_SHORT[g]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-1 bg-[#F4EBDB] p-1 rounded-[3px] mb-5 border border-black/12">
            <button
              type="button"
              onClick={() => setIsSubscribe(false)}
              className={`text-[13px] font-semibold py-1.5 px-2.5 rounded-[3px] transition-colors ${
                !isSubscribe
                  ? 'bg-white text-black border border-black/15'
                  : 'text-[#45494B] hover:text-black'
              }`}
              data-testid={`once-${product.id}`}
            >
              One-time purchase
            </button>
            <button
              type="button"
              onClick={() => setIsSubscribe(true)}
              className={`text-[13px] font-semibold py-1.5 px-2.5 rounded-[3px] transition-colors inline-flex items-center justify-center gap-1.5 ${
                isSubscribe
                  ? 'bg-[#00B18F] text-black'
                  : 'text-[#45494B] hover:text-black'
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
                <div className="text-[22px] font-bold text-black tabular-nums leading-tight">
                  {formatDhs(finalPrice)}
                </div>
                {isSubscribe && (
                  <div className="text-[12px] text-[#868785] line-through tabular-nums">
                    {formatDhs(basePrice)}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleAdd}
                className="bg-black text-white rounded-[3px] text-[13px] font-semibold px-6 py-3 hover:bg-[#202223] transition-colors shrink-0"
                data-testid={`button-add-to-cart-${product.id}`}
              >
                {isSubscribe ? 'Subscribe & add to cart' : 'Add to cart'}
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[12px] text-[#45494B] pt-2.5 border-t border-black/10">
              <ShieldCheck size={14} strokeWidth={1.75} className="text-black shrink-0" />
              <span>Freshly roasted to order · Direct trade certified</span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  const imageBg =
    blockAccent === 'cobalt'
      ? 'bg-[#334FB4]'
      : blockAccent === 'green'
      ? 'bg-[#00B18F]'
      : 'bg-[#F4EBDB]';

  return (
    <article
      data-testid={`card-product-${product.id}`}
      className="bg-[#FBF5EA] border border-black/12 rounded-[4px] overflow-hidden relative flex flex-col transition-all duration-200 hover:border-black/35 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(0,0,0,0.10)]"
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <StampTag tone={badgeTone}>{product.badge}</StampTag>
        </div>
      )}

      <div
        className={`${
          variant === 'compact' ? 'h-[165px]' : 'h-[195px]'
        } ${imageBg} relative overflow-hidden p-4 flex items-center justify-center border-b border-black/10`}
      >
        {blockAccent === 'none'
          ? <ProductStage accent={stageAccentFor(product.id)} />
          : <ProductStage accent="#F6B50B" tone="dark" />}
        <Link
          href={productPath}
          aria-label={`View ${product.name} coffee details`}
          data-testid={`link-product-image-${product.id}`}
          className="relative z-10 w-full h-full"
        >
          <img
            src={product.img}
            alt={product.name}
            className="w-full h-full object-contain transition-transform duration-300 hover:scale-[1.03] drop-shadow-[0_6px_10px_rgba(0,0,0,0.12)]"
            loading="lazy"
          />
        </Link>
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        {/* Signature Cypher Roaster Stamp + Rating */}
        <div className="flex flex-wrap items-center justify-between gap-1.5 mb-2.5">
          <RoasterStamp origin={product.origin} process={product.process} />
          <span
            className="inline-flex items-center gap-1 text-[12px] font-semibold text-black shrink-0"
            aria-label={`Rated ${product.rating} out of 5 from ${product.reviewCount} reviews`}
          >
            <Star size={13} strokeWidth={1.75} className="fill-black text-black" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#45494B]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="font-display text-[20px] text-black uppercase mb-2 leading-snug">
          <Link
            href={productPath}
            data-testid={`link-product-name-${product.id}`}
            className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-[#334FB4] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#334FB4]"
          >
            {product.name}
          </Link>
        </h3>

        {/* Squared flavour-note stamps */}
        <div className="flex flex-wrap gap-1.5 mb-3.5">
          {product.notes.map(note => (
            <StampTag key={note} tone="muted" dotColor={flavourColor(note)}>
              {note}
            </StampTag>
          ))}
        </div>

        {/* Inline options: Weight + Grind */}
        <div className="grid grid-cols-2 gap-2 mb-2.5 pt-3 border-t border-black/10">
          <div>
            <span className="block text-[12px] font-semibold text-[#45494B] mb-1">
              Weight
            </span>
            <div className="grid grid-cols-2 gap-1">
              {WEIGHT_OPTIONS.map(opt => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWeight(opt.id)}
                  className={`text-[12px] font-semibold py-1.5 rounded-[3px] border transition-colors ${
                    weight === opt.id
                      ? 'bg-black border-black text-white'
                      : 'bg-white border-black/18 text-black hover:border-black'
                  }`}
                  data-testid={`weight-${product.id}-${opt.id}`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-[12px] font-semibold text-[#45494B] mb-1">
              Grind
            </span>
            <div className="flex flex-wrap gap-1" role="group" aria-label="Grind">
              {GRIND_OPTIONS.map(g => (
                <button
                  key={g}
                  type="button"
                  aria-pressed={grind === g}
                  onClick={() => setGrind(g)}
                  className={`text-[11px] font-semibold px-2 py-1.5 rounded-[3px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#334FB4] ${
                    grind === g
                      ? 'bg-black border-black text-white'
                      : 'bg-white border-black/18 text-black hover:border-black'
                  }`}
                  data-testid={`grind-${product.id}-${grindTestId(g)}`}
                >
                  {GRIND_SHORT[g]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* One-time vs Subscribe & Save 10% */}
        <div className="grid grid-cols-2 gap-1 bg-[#F4EBDB] p-1 rounded-[3px] mb-3.5 border border-black/10">
          <button
            type="button"
            onClick={() => setIsSubscribe(false)}
            className={`text-[12px] font-semibold py-1.5 px-2 rounded-[3px] transition-colors ${
              !isSubscribe
                ? 'bg-black text-white'
                : 'text-[#45494B] hover:text-black'
            }`}
            data-testid={`once-${product.id}`}
          >
            One-time
          </button>
          <button
            type="button"
            onClick={() => setIsSubscribe(true)}
            className={`text-[12px] font-semibold py-1.5 px-2 rounded-[3px] transition-colors inline-flex items-center justify-center gap-1 ${
              isSubscribe
                ? 'bg-[#00B18F] text-black'
                : 'text-[#45494B] hover:text-black'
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
              <div className="text-[18px] font-bold text-black tabular-nums leading-tight">
                {formatDhs(finalPrice)}
              </div>
              {isSubscribe && (
                <div className="text-[12px] text-[#868785] line-through tabular-nums">
                  {formatDhs(basePrice)}
                </div>
              )}
            </div>
            <button
              type="button"
              onClick={handleAdd}
              className="bg-black text-white rounded-[3px] text-[12px] font-semibold px-4 py-2.5 hover:bg-[#202223] transition-colors shrink-0"
              data-testid={`button-add-to-cart-${product.id}`}
            >
              {isSubscribe ? 'Subscribe + Add' : 'Add to cart'}
            </button>
          </div>

          <div className="flex items-center gap-1.5 text-[11.5px] text-[#45494B] pt-2 border-t border-black/10">
            <ShieldCheck size={13} strokeWidth={1.75} className="text-black shrink-0" />
            <span>Freshly roasted to order · Direct trade</span>
          </div>
        </div>
      </div>
    </article>
  );
}

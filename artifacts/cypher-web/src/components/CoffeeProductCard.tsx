import { useState } from 'react';
import { Link } from 'wouter';
import {
  CoffeeProduct,
  GRIND_OPTIONS,
  WEIGHT_OPTIONS,
  GrindOption,
  WeightOption,
  formatDhs,
} from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { RoasterStamp, StampTag, CountryFlag } from '@/components/RoasterStamp';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';
import { StampButton } from '@/components/StampButton';
import { CyLoop, CyShield, CyBean } from '@/components/icons/cypher';
import { flavourColor, roastLevel, roastDepth, flagFor } from '@/lib/originFlavour';
import { palateOf } from '@/lib/palate';
import { PalateSeal, PalateLabel } from '@/components/PalateSeal';
import { cdnImg, cdnSrcSet } from '@/lib/img';

/**
 * Honest roast register — five engraved beans struck solid up to the roast
 * depth, the rest left as hairline outlines, with the named level alongside.
 * Replaces the old invented star rating and the flat colour dot.
 */
function RoastMark({ process, dark = false }: { process: string; dark?: boolean }) {
  const r = roastLevel(process);
  if (!r) return null;
  const depth = roastDepth(process);
  return (
    <span
      className={`inline-flex shrink-0 items-center gap-2 font-stamp text-[9.5px] font-semibold uppercase tracking-[0.07em] ${
        dark ? 'text-[#FBF5EA]/85' : 'text-[#45494B]'
      }`}
      aria-label={`${r.label} roast — ${depth} of 5`}
      title={`${r.label} roast`}
    >
      <span className="inline-flex items-center gap-[2.5px]" aria-hidden="true">
        {[1, 2, 3, 4, 5].map(i => (
          <CyBean key={i} size={11} filled={i <= depth} color={r.color} />
        ))}
      </span>
      {r.label} roast
    </span>
  );
}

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
  const perKg = Math.round(finalPrice / (weight === '1kg' ? 1000 : 250) * 1000);

  const handleAdd = () => {
    if (product.inStoreOnly) return; // showcase lot — not sold online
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
  const palate = palateOf(product);
  const productPath = `/coffee/${product.id.replace(/^coffee-/, '')}`;
  const specOrigin = product.origin.replace(/^Single Origin\s*·\s*/i, '').trim();
  const specProcess = product.process.split('·')[0].trim();
  const specRoast = roastLevel(product.process);
  const specFlag = flagFor(product.origin);

  if (variant === 'hero') {
    const posterBg = blockAccent === 'cobalt' ? '#3B2140' : '#00B18F';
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
          <ProductStage accent="#F3C13C" tone="dark" />
          {product.badge && (
            <div className="absolute top-4 left-4 z-10">
              <StampTag tone={badgeTone}>{product.badge}</StampTag>
            </div>
          )}
          <div className="absolute top-3.5 right-3.5 z-10 drop-shadow-[2px_2px_0_rgba(0,0,0,0.25)]">
            <PalateSeal palate={palate} size={62} />
          </div>
          <Link
            href={productPath}
            aria-label={`View ${product.name} coffee details`}
            data-testid={`link-product-image-${product.id}`}
            className="relative z-10"
          >
            <img
              src={cdnImg(product.img, 480)}
              srcSet={cdnSrcSet(product.img, [240, 360, 480])}
              sizes="215px"
              width={215}
              height={235}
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
            <span className="font-stamp text-[11px] font-semibold uppercase tracking-[0.06em] text-[#0A8A6F]">
              #1 Roaster&apos;s Pick
            </span>
            <RoastMark process={product.process} />
          </div>
          <div className="mb-3 flex items-center gap-2">
            <PalateLabel palate={palate} />
            <span className="font-stamp text-[10px] uppercase tracking-[0.05em] text-[#8a8b86]">
              · {palate.tagline}
            </span>
          </div>

          <h3 className="font-display text-[30px] sm:text-[34px] text-black uppercase leading-[1.04] mb-2">
            <Link
              href={productPath}
              data-testid={`link-product-name-${product.id}`}
              className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-[#0A8A6F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F]"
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
                    className={`text-[12px] font-semibold px-2.5 py-1.5 rounded-[3px] border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8A6F] ${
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
              <CyLoop size={13} />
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
                  <div className="text-[12px] text-[#5f615f] line-through tabular-nums">
                    {formatDhs(basePrice)}
                  </div>
                )}
              </div>
              <button
                type="button"
                onClick={handleAdd}
                disabled={product.inStoreOnly}
                className={`rounded-[3px] text-[13px] font-semibold px-6 py-3 shrink-0 transition-colors ${product.inStoreOnly ? 'bg-[#E7DFCD] text-[#45494B] cursor-not-allowed' : 'bg-black text-white hover:bg-[#202223]'}`}
                data-testid={`button-add-to-cart-${product.id}`}
              >
                {product.inStoreOnly ? 'In-store only' : isSubscribe ? 'Subscribe & add to cart' : 'Add to cart'}
              </button>
            </div>
            <div className="flex items-center gap-1.5 text-[12px] text-[#45494B] pt-2.5 border-t border-black/10">
              <CyShield size={14} className="text-black shrink-0" />
              <span>Freshly roasted to order · Direct trade certified</span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  const imageBg =
    blockAccent === 'cobalt'
      ? 'bg-[#3B2140]'
      : blockAccent === 'green'
      ? 'bg-[#00B18F]'
      : 'bg-[#F4EBDB]';

  return (
    <article
      data-testid={`card-product-${product.id}`}
      className="bg-[#FBF5EA] border border-black/12 rounded-[4px] overflow-hidden relative flex flex-col transition-all duration-200 hover:border-black/35 hover:-translate-y-[3px] hover:shadow-[0_10px_24px_rgba(0,0,0,0.10)]"
    >
      {/* ===== MARKETING IMAGE — the arc + bag identify the product, with the
           origin, roast, taste and palate printed on top of it ===== */}
      <div className={`relative overflow-hidden ${imageBg}`}>
        {blockAccent === 'none'
          ? <ProductStage accent={palate.stageColor} subtle />
          : <ProductStage accent="#F3C13C" tone="dark" subtle />}

        {product.badge && (
          <div className="absolute top-3 left-3 z-20">
            <StampTag tone={badgeTone}>{product.badge}</StampTag>
          </div>
        )}
        {/* Palate crest — pressed onto the print, opposite the badge */}
        <div className="absolute top-2.5 right-2.5 z-20 drop-shadow-[2px_2px_0_rgba(0,0,0,0.22)]">
          <PalateSeal palate={palate} size={variant === 'compact' ? 50 : 58} />
        </div>

        {/* bag */}
        <Link
          href={productPath}
          aria-label={`View ${product.name} coffee details`}
          data-testid={`link-product-image-${product.id}`}
          className="relative z-10 block pt-9 pb-2 px-4"
        >
          <img
            src={cdnImg(product.img, 560)}
            srcSet={cdnSrcSet(product.img, [280, 420, 560])}
            sizes="(max-width: 640px) 90vw, 300px"
            width={300}
            height={variant === 'compact' ? 150 : 180}
            alt={product.name}
            className={`mx-auto w-auto ${variant === 'compact' ? 'h-[150px]' : 'h-[180px]'} object-contain transition-transform duration-300 hover:scale-[1.03] drop-shadow-[0_8px_12px_rgba(0,0,0,0.16)]`}
            loading="lazy"
          />
        </Link>
      </div>

      {/* ===== SPEC STRIP — name, origin, roast, flavour on clean cream, lifted
           off the poster so the engraved bag reads as the hero and text stays crisp ===== */}
      <div className="px-4 pt-3.5 pb-1">
          <h3 className="font-display text-[22px] text-black uppercase leading-[1.02] mb-1.5">
            <Link
              href={productPath}
              data-testid={`link-product-name-${product.id}`}
              className="underline decoration-transparent underline-offset-4 transition-[text-decoration-color] hover:decoration-[#0A8A6F] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A8A6F]"
            >
              {product.name}
            </Link>
          </h3>

          <div className="mb-2.5 flex flex-wrap items-center gap-x-1.5 gap-y-1 font-stamp text-[10.5px] font-medium uppercase tracking-[0.05em] text-[#45494B]">
            {specFlag && <CountryFlag flag={specFlag} className="mr-0.5" />}
            <span className="font-semibold text-black">{specOrigin}</span>
            <span className="text-black/30">·</span>
            <span>{specProcess}</span>
          </div>

          {/* roast depth — engraved bean register */}
          {specRoast && (
            <div className="mb-2.5 -mt-1">
              <RoastMark process={product.process} />
            </div>
          )}

          {/* taste — flavour-wheel dots (stable height keeps the grid aligned) */}
          <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 min-h-[18px]">
            {product.notes.map(note => (
              <span
                key={note}
                className="inline-flex items-center gap-1.5 font-stamp text-[10.5px] uppercase tracking-[0.03em] text-black"
              >
                <span
                  className="h-[8px] w-[8px] shrink-0 rounded-full border border-black/35"
                  style={{ backgroundColor: flavourColor(note) }}
                  aria-hidden="true"
                />
                {note}
              </span>
            ))}
          </div>
      </div>

      {/* ===== CONFIGURATOR — torn from the poster above like one printed ticket ===== */}
      <div className="relative flex flex-1 flex-col px-4 pb-4 pt-[18px] sm:px-5">
        {/* perforation tear-line + stub notches */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-0 left-2 right-2 h-[2px] [background-image:radial-gradient(circle,rgba(0,0,0,0.3)_1.1px,transparent_1.3px)] [background-size:8px_2px]"
        />
        <span aria-hidden="true" className="pointer-events-none absolute -top-[6px] -left-[7px] h-3 w-3 rounded-full bg-[#FBF5EA] ring-1 ring-black/12" />
        <span aria-hidden="true" className="pointer-events-none absolute -top-[6px] -right-[7px] h-3 w-3 rounded-full bg-[#FBF5EA] ring-1 ring-black/12" />

        {/* Bag size */}
        <div className="mb-2.5 flex items-center justify-between gap-3">
          <span className="font-stamp text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#5f615f]">
            Bag size
          </span>
          <div className="flex gap-1.5" role="group" aria-label="Bag size">
            {WEIGHT_OPTIONS.map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setWeight(opt.id)}
                aria-pressed={weight === opt.id}
                className={`rounded-[3px] border-2 border-black px-3.5 py-1 font-stamp text-[11.5px] font-bold uppercase tracking-[0.03em] transition-all duration-100 ${
                  weight === opt.id
                    ? 'bg-black text-[#F4EBDB] translate-x-[1.5px] translate-y-[1.5px] shadow-none'
                    : 'bg-white text-black shadow-[2px_2px_0_rgba(0,0,0,0.85)] hover:-translate-y-[1px] hover:shadow-[3px_3px_0_rgba(0,0,0,0.85)]'
                }`}
                data-testid={`weight-${product.id}-${opt.id}`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Grind — compact chips that wrap evenly, no empty grid cell */}
        <div className="mb-3">
          <span className="mb-1.5 block font-stamp text-[10.5px] font-semibold uppercase tracking-[0.07em] text-[#5f615f]">
            Grind
          </span>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Grind">
            {GRIND_OPTIONS.map(g => (
              <button
                key={g}
                type="button"
                aria-pressed={grind === g}
                onClick={() => setGrind(g)}
                className={`rounded-[3px] border-2 border-black px-2.5 py-1 font-stamp text-[11px] font-bold uppercase tracking-[0.03em] transition-all duration-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A8A6F] ${
                  grind === g
                    ? 'bg-black text-[#F4EBDB] translate-x-[1.5px] translate-y-[1.5px] shadow-none'
                    : 'bg-white text-black shadow-[2px_2px_0_rgba(0,0,0,0.85)] hover:-translate-y-[1px] hover:shadow-[3px_3px_0_rgba(0,0,0,0.85)]'
                }`}
                data-testid={`grind-${product.id}-${grindTestId(g)}`}
              >
                {GRIND_SHORT[g]}
              </button>
            ))}
          </div>
        </div>

        {/* Subscribe & save — toggle with a teal SAVE stamp so the offer reads */}
        <button
          type="button"
          onClick={() => setIsSubscribe(s => !s)}
          aria-pressed={isSubscribe}
          className={`mb-4 flex w-full items-center gap-2 rounded-[3px] border-2 px-3 py-2 transition-colors ${
            isSubscribe
              ? 'border-[#00B18F] bg-[#00B18F]/12'
              : 'border-black/15 bg-white hover:border-black/40'
          }`}
          data-testid={`sub-${product.id}`}
        >
          <span
            className={`flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-[3px] border-2 ${
              isSubscribe ? 'border-[#00B18F] bg-[#00B18F]' : 'border-black/30 bg-white'
            }`}
            aria-hidden="true"
          >
            {isSubscribe && <CyLoop size={10} className="text-black" />}
          </span>
          <span className="text-[12.5px] font-semibold text-black">Subscribe</span>
          <span className="ml-auto rounded-[2px] bg-[#00B18F] px-1.5 py-0.5 font-stamp text-[9.5px] font-bold uppercase tracking-[0.05em] text-black">
            Save 10%
          </span>
        </button>

        {/* Price + letterpress stamp CTA */}
        <div className="mt-auto">
          <div className="mb-2.5 flex items-baseline justify-between gap-2">
            <span className="font-display text-[22px] tabular-nums leading-none text-black">
              {formatDhs(finalPrice)}
            </span>
            {isSubscribe ? (
              <span className="font-stamp text-[11px] uppercase tracking-[0.04em] text-[#5f615f]">
                <span className="line-through">{formatDhs(basePrice)}</span> · club price
              </span>
            ) : (
              <span className="font-stamp text-[10.5px] uppercase tracking-[0.04em] text-[#5f615f] tabular-nums">
                {formatDhs(perKg)}/kg
              </span>
            )}
          </div>

          {product.inStoreOnly ? (
            <StampButton href="/contact" tone="green" size="md" block data-testid={`button-add-to-cart-${product.id}`}>
              Find at the roastery
            </StampButton>
          ) : (
            <StampButton
              as="button"
              onClick={handleAdd}
              tone="ink"
              size="md"
              block
              data-testid={`button-add-to-cart-${product.id}`}
            >
              {isSubscribe ? 'Subscribe + add to bag' : 'Add to bag'}
            </StampButton>
          )}

          <div className="mt-3 flex items-center gap-1.5 border-t border-black/10 pt-2.5 text-[11.5px] text-[#45494B]">
            <CyShield size={13} className="shrink-0 text-black" />
            <span>{product.inStoreOnly ? 'Available in-store · Al Quoz roastery' : 'Freshly roasted to order · Direct trade'}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

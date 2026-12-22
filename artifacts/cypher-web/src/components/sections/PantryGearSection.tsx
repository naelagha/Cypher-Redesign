import { cdnImg, cdnSrcSet } from '@/lib/img';
import { PANTRY_GEAR_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';

const BADGE_TONE: Record<string, string> = {
  best: 'bg-[#E23A2E] text-white',
  new: 'bg-[#00B18F] text-white',
  gold: 'bg-[#F3C13C] text-black',
  dark: 'bg-black text-white',
};

function PantryCard({ product }: { product: SimpleProduct }) {
  const { addItem } = useCart();
  const accent = stageAccentFor(product.id);

  const handleAdd = () => {
    addItem({
      key: product.id,
      productId: product.id,
      name: product.name,
      image: product.img,
      unitPrice: product.price,
      variantLabel: product.subCategory,
      category: 'pantry-gear',
    });
  };

  return (
    <article
      data-testid={`card-pantry-${product.id}`}
      className="group flex flex-col overflow-hidden rounded-[4px] border border-black/12 bg-[#FBF5EA] transition-colors hover:border-black/35"
    >
      <div className="relative aspect-square overflow-hidden border-b border-black/10">
        <ProductStage accent={accent} />
        {product.badge && (
          <span
            className={`absolute left-3 top-3 z-20 rounded-[3px] border-2 border-black px-2 py-[2px] font-mono text-[10px] font-semibold uppercase tracking-[0.1em] shadow-[2px_2px_0_rgba(0,0,0,0.9)] ${
              BADGE_TONE[product.badgeTone ?? 'dark'] ?? BADGE_TONE.dark
            }`}
          >
            {product.badge}
          </span>
        )}
        <span className="absolute right-3 top-3 z-20 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-black/55">
          {product.subCategory}
        </span>
        <img
          src={cdnImg(product.img, 500)}
          srcSet={cdnSrcSet(product.img, [300, 500, 700])}
          sizes="(max-width: 640px) 50vw, 25vw"
          alt={product.name}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain p-6 drop-shadow-[0_6px_10px_rgba(0,0,0,0.12)] transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[15px] uppercase leading-[1.1] tracking-[0.01em] text-black">
          {product.name}
        </h3>
        <p className="mt-1 line-clamp-2 text-[12px] leading-[1.45] text-[#45494B]">
          {product.description}
        </p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4">
          <span className="font-display text-[18px] text-black tabular-nums whitespace-nowrap">{formatDhs(product.price)}</span>
          <StampButton as="button" onClick={handleAdd} tone="ink" size="sm" className="ml-auto shrink-0 whitespace-nowrap" data-testid={`add-pantry-${product.id}`}>
            Add to cart
          </StampButton>
        </div>
      </div>
    </article>
  );
}

export default function PantryGearSection() {
  return (
    <section id="pantry-gear" className="cy-section bg-[#F4EBDB] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        <div className="mb-8 max-w-[640px]" data-reveal>
          <ArabicKicker ar="المؤن والأدوات" en="Pantry & Gear" />
          <h2 className="mt-3 font-display text-[32px] uppercase leading-[0.98] tracking-[-0.01em] text-black sm:text-[40px]">
            Cold brew, decaf &amp; the kit to brew it
          </h2>
          <p className="mt-3 text-[14px] leading-[1.55] text-[#45494B]">
            Ready-to-pour cold brew, caffeine-free roasts, a rare cascara, and the grinders and kettles
            we actually use on the bar — everything beyond the bag.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4" data-reveal>
          {PANTRY_GEAR_PRODUCTS.map(p => (
            <PantryCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

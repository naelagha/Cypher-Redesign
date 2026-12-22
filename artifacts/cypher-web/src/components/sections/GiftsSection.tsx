import { cdnImg, cdnSrcSet } from '@/lib/img';
import { GIFT_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';

function GiftCard({ product }: { product: SimpleProduct }) {
  const { addItem } = useCart();
  return (
    <article
      data-testid={`card-gift-${product.id}`}
      className="group flex flex-col overflow-hidden rounded-[4px] border-2 border-black bg-[#FBF5EA] shadow-[3px_3px_0_rgba(0,0,0,0.9)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden border-b-2 border-black/80">
        <ProductStage accent={stageAccentFor(product.id)} />
        <span className="absolute right-3 top-3 z-20 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-black/55">
          {product.subCategory}
        </span>
        <img
          src={cdnImg(product.img, 500)}
          srcSet={cdnSrcSet(product.img, [300, 500, 700])}
          sizes="(max-width: 640px) 100vw, 25vw"
          alt={product.name}
          loading="lazy"
          className="relative z-10 h-full w-full object-contain p-5 transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="font-display text-[15px] uppercase leading-[1.1] text-black">{product.name}</h3>
        <p className="mt-1 line-clamp-2 text-[12px] leading-[1.45] text-[#45494B]">{product.description}</p>
        <div className="mt-auto flex flex-wrap items-center gap-x-3 gap-y-2 pt-4">
          <span className="font-display text-[18px] text-black tabular-nums whitespace-nowrap">{formatDhs(product.price)}</span>
          <StampButton
            as="button"
            tone="ink"
            size="sm"
            className="ml-auto shrink-0 whitespace-nowrap"
            onClick={() =>
              addItem({
                key: product.id,
                productId: product.id,
                name: product.name,
                image: product.img,
                unitPrice: product.price,
                variantLabel: product.subCategory,
                category: 'pantry-gear',
              })
            }
            data-testid={`add-gift-${product.id}`}
          >
            Add to cart
          </StampButton>
        </div>
      </div>
    </article>
  );
}

export default function GiftsSection() {
  return (
    <section id="gifts" className="cy-section bg-[#F4EBDB] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-6 sm:px-10">
        <div className="mb-8 max-w-[620px]" data-reveal>
          <ArabicKicker ar="الهدايا والمجموعات" en="Gifts & Bundles" />
          <h2 className="mt-3 font-display text-[32px] uppercase leading-[0.98] tracking-[-0.01em] text-black sm:text-[40px]">
            Give the code away
          </h2>
          <p className="mt-3 text-[14px] leading-[1.55] text-[#45494B]">
            Curated gift sets and open-ended gift cards — let them decode their own cup.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4" data-reveal>
          {GIFT_PRODUCTS.map(p => (
            <GiftCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  );
}

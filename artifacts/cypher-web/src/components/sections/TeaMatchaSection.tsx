import { useState } from 'react';
import { cdnImg, cdnSrcSet } from '@/lib/img';
import { CyShield } from '@/components/icons/cypher';
import { TEA_MATCHA_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { StampTag, ArabicKicker } from '@/components/RoasterStamp';
import { MatchaStage } from '@/components/MatchaStage';

/** A tight matcha-green palette so every tea card carries its own scene while the
 *  section stays cohesive. Chosen by a stable hash of the product id. */
const TEA_SCENES = [
  { bg: '#0F9E7E', sun: '#D83A2C', mountain: '#0A6E59', blossom: '#F2A9BC' },
  { bg: '#0A8A6F', sun: '#F3C13C', mountain: '#086B57', blossom: '#F7EFDF' },
  { bg: '#1DA98A', sun: '#D83A2C', mountain: '#0C7A63', blossom: '#F2A9BC' },
  { bg: '#13907A', sun: '#F3C13C', mountain: '#0A6E59', blossom: '#F2A9BC' },
];

function teaScene(id: string) {
  let h = 0;
  for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
  return TEA_SCENES[h % TEA_SCENES.length];
}

function TeaCard({ product, wide = false }: { product: SimpleProduct; wide?: boolean }) {
  const { addItem } = useCart();
  const scene = teaScene(product.id);
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] ?? '');

  const optionMultiplier =
    selectedOption.includes('100g') ||
    selectedOption.includes('150g') ||
    selectedOption.includes('120g')
      ? 1.85
      : 1;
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

  const badgeTone =
    product.badgeTone === 'best'
      ? 'ink'
      : product.badgeTone === 'gold'
      ? 'gold'
      : 'cherry';

  return (
    <article
      data-testid={`card-tea-${product.id}`}
      className={`bg-[#FBF5EA] border border-black/12 rounded-[4px] overflow-hidden relative flex transition-colors hover:border-black/35 ${
        wide ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <StampTag tone={badgeTone}>{product.badge}</StampTag>
        </div>
      )}

      <div
        className={`${
          wide ? 'md:w-[44%] h-[240px] md:h-auto bg-[#00B18F] p-5' : 'h-[195px] p-4'
        } overflow-hidden shrink-0 border-b ${
          wide ? 'md:border-b-0 md:border-r' : ''
        } border-black/12 relative overflow-hidden flex items-center justify-center`}
        style={wide ? undefined : { backgroundColor: scene.bg }}
      >
        {wide
          ? <MatchaStage />
          : <MatchaStage compact sun={scene.sun} mountain={scene.mountain} blossom={scene.blossom} />}
        <img
          src={cdnImg(product.img, 480)}
          srcSet={cdnSrcSet(product.img, [240, 360, 480])}
          sizes="(max-width: 640px) 90vw, 280px"
          alt={product.name}
          className="w-full h-full object-contain relative z-10 drop-shadow-[0_6px_10px_rgba(0,0,0,0.12)]"
          loading="lazy"
        />
      </div>

      <div className={`p-5 flex flex-col flex-1 ${wide ? 'md:justify-center' : ''}`}>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <StampTag tone="muted">{product.subCategory}</StampTag>
        </div>

        <h3 className={`font-display text-black uppercase mb-1.5 leading-snug ${wide ? 'text-[26px]' : 'text-[19px]'}`}>
          {product.name}
        </h3>
        {wide && (
          <p className="text-[14px] text-[#45494B] leading-[1.6] mb-3">
            {product.description}
          </p>
        )}

        {product.notes && (
          <div className="flex flex-wrap gap-1.5 mb-3.5">
            {product.notes.map(note => (
              <StampTag key={note} tone="muted">
                {note}
              </StampTag>
            ))}
          </div>
        )}

        {product.options && (
          <div className="grid grid-cols-2 gap-1.5 mb-4 pt-2.5 border-t border-black/10">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(opt)}
                className={`text-[12px] font-semibold py-1.5 px-2 rounded-[3px] border transition-colors ${
                  selectedOption === opt
                    ? 'bg-black border-black text-white'
                    : 'bg-white border-black/18 text-black hover:border-black'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className={wide ? 'mt-6' : 'mt-auto'}>
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="text-[18px] font-bold text-black tabular-nums">
              {formatDhs(price)}
            </span>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-black text-white rounded-[3px] text-[12px] font-semibold px-4 py-2.5 hover:bg-[#202223] transition-colors"
              data-testid={`button-quick-add-${product.id}`}
            >
              Add to cart
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-[#45494B] pt-2 border-t border-black/10">
            <CyShield size={13} className="text-black shrink-0" />
            <span>
              {product.id.startsWith('drink-')
                ? 'Freshly made · Chilled & ready'
                : product.subCategory.includes('Matcha') || product.subCategory.includes('Grade')
                  ? 'Stone-milled · Air-sealed'
                  : 'Single-estate loose leaf · Air-sealed'}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TeaMatchaSection() {
  const [featuredTea, ...otherTeas] = TEA_MATCHA_PRODUCTS;

  return (
    <section
      id="tea-matcha"
      className="relative overflow-hidden bg-[#F4EBDB] py-20 px-6 md:px-12 border-b border-black/12"
    >
      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <ArabicKicker ar="شاي وماتشا" en="Direct-harvest loose leaf & stone-milled Uji" />
            <h2 className="font-display text-[36px] md:text-[44px] text-black uppercase leading-[1.02]">
              Teas &amp; Matcha
            </h2>
            <p className="text-[15px] text-[#45494B] mt-2 max-w-[540px]">
              High-mountain oolongs, aromatic yuzu black tea, and first-harvest ceremonial matcha — curated with the same rigor as our specialty coffee.
            </p>
          </div>
          <a
            href="#tea-matcha"
            className="inline-flex items-center font-stamp text-[12px] uppercase tracking-[0.04em] text-black hover:text-[#0A8A6F] shrink-0 underline underline-offset-4 decoration-2"
          >
            Explore all teas
          </a>
        </div>

        <div className="flex flex-col gap-6">
          {featuredTea && <TeaCard product={featuredTea} wide />}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {otherTeas.map(product => (
              <TeaCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

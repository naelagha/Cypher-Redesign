import { useState } from 'react';
import { Star, ArrowUpRight } from 'lucide-react';
import { COFFEE_PRODUCTS, CoffeeProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { RoasterStamp, StampTag, ArabicKicker } from '@/components/RoasterStamp';

const panels = COFFEE_PRODUCTS.slice(0, 4);

export default function FlavourSection() {
  return (
    <section className="relative overflow-hidden bg-[#202223] py-20 px-6 md:px-12 border-b border-white/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: 0.4,
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.07) 1px, transparent 1.4px)',
          backgroundSize: '7px 7px',
        }}
      />
      <div className="relative z-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <ArabicKicker ar="نكهات القهوة" en="Tasting notes decoded" dark />
            <h2 className="font-display text-[36px] md:text-[44px] text-[#FBF5EA] uppercase leading-[1.02]">
              Know Your Flavour
            </h2>
          </div>
          <a
            href="#shop-coffee"
            className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#00B18F] hover:text-white transition-colors shrink-0"
          >
            <span>Browse all roasts</span>
            <ArrowUpRight size={15} strokeWidth={1.75} />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {panels.map(panel => (
            <FlavourPanel key={panel.id} panel={panel} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlavourPanel({ panel }: { panel: CoffeeProduct }) {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();

  const handleQuickAdd = () => {
    addItem({
      key: `${panel.id}-250g-Whole Bean-once`,
      productId: panel.id,
      name: panel.name,
      image: panel.img,
      unitPrice: panel.basePrice250g,
      variantLabel: '250g · Whole Bean',
      category: 'coffee',
    });
  };

  return (
    <div
      className="relative overflow-hidden min-h-[380px] rounded-[4px] border border-white/12"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`flavour-panel-${panel.id}`}
    >
      <img
        src={panel.img}
        alt={panel.name}
        className="w-full h-full object-contain absolute inset-0 bg-[#181A1B]"
        style={{ minHeight: 380 }}
        loading="lazy"
      />
      <div
        className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 transition-colors duration-300"
        style={{ background: hovered ? 'rgba(0,0,0,0.78)' : 'rgba(0,0,0,0.62)' }}
      >
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <RoasterStamp origin={panel.origin} process={panel.process} dark />
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#FBF5EA]">
            <Star size={13} strokeWidth={1.75} className="fill-[#F6B50B] text-[#F6B50B]" />
            {panel.rating.toFixed(1)} ({panel.reviewCount})
          </span>
        </div>
        <div className="font-display text-[32px] sm:text-[36px] text-[#FBF5EA] uppercase mb-1 leading-tight">
          {panel.name}
        </div>
        <div className="text-[14px] text-[#FBF5EA]/75 mb-3.5">{panel.process}</div>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {panel.notes.map(note => (
            <StampTag key={note} tone="dark">
              {note}
            </StampTag>
          ))}
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-[22px] font-bold text-[#FBF5EA] tabular-nums">
            {formatDhs(panel.basePrice250g)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="bg-[#00B18F] text-black border-none rounded-[3px] text-[13px] font-semibold px-5 py-2.5 hover:bg-[#00B18F]/90 transition-colors"
            data-testid={`button-flavour-add-${panel.id}`}
          >
            Add to cart
          </button>
        </div>
      </div>
    </div>
  );
}

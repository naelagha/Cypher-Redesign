import { useState } from 'react';
import { Star } from 'lucide-react';
import { COFFEE_PRODUCTS, CoffeeProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

const panels = COFFEE_PRODUCTS.slice(0, 4);

export default function FlavourSection() {
  return (
    <section className="bg-[#0D0D0D] py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-4 mb-10">
          <h2 className="text-[36px] md:text-[42px] font-bold text-white">
            Know Your <em className="text-[#C8A96E] italic">Flavour</em>
          </h2>
          <a
            href="#shop-coffee"
            className="sm:ml-auto text-[13px] font-bold tracking-[.06em] text-[#00B18F] hover:text-[#00C9A2] uppercase shrink-0"
          >
            BROWSE ALL ROASTS ↗
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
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
      className="relative overflow-hidden min-h-[380px] sm:min-h-[400px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`flavour-panel-${panel.id}`}
    >
      <img
        src={panel.img}
        alt={panel.name}
        className="w-full h-full object-contain absolute inset-0 bg-[#111]"
        style={{ minHeight: 380 }}
        loading="lazy"
      />
      <div
        className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 transition-all duration-300"
        style={{ background: hovered ? 'rgba(0,0,0,0.72)' : 'rgba(0,0,0,0.58)' }}
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <div className="text-[12px] font-bold tracking-[.1em] uppercase text-[#00B18F]">
            {panel.origin}
          </div>
          <span className="inline-flex items-center gap-1 text-[12px] font-bold text-white">
            <Star size={13} className="fill-[#C8A96E] text-[#C8A96E]" />
            {panel.rating.toFixed(1)} ({panel.reviewCount})
          </span>
        </div>
        <div className="text-[32px] sm:text-[36px] font-bold text-white mb-1 leading-tight">
          {panel.name}
        </div>
        <div className="text-[14px] text-[#D4D0C8] mb-3">{panel.process}</div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {panel.notes.map(note => (
            <span
              key={note}
              className="text-[12px] text-white/95 bg-white/15 border border-white/25 px-3 py-1 rounded-full"
            >
              {note}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <span className="text-[22px] font-extrabold text-white tabular-nums">
            {formatDhs(panel.basePrice250g)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            className="bg-[#00B18F] text-[#0D0D0D] border-none rounded-lg text-[12px] font-bold tracking-[.06em] px-5 py-2.5 uppercase hover:bg-[#00C9A2] transition-colors"
            data-testid={`button-flavour-add-${panel.id}`}
          >
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

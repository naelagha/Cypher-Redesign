import { useState } from 'react';
import { Star, ShieldCheck, Coffee } from 'lucide-react';
import { CAPSULES_MACHINES_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';

function CapsuleMachineCard({ product }: { product: SimpleProduct }) {
  const { addItem } = useCart();
  const [selectedOption, setSelectedOption] = useState(product.options?.[0] ?? '');

  const isPack3 = selectedOption.includes('3 Boxes');
  const isSubPlan = selectedOption.includes('Sub Plan');
  const displayPrice = isPack3
    ? Math.round(product.price * 3 * 0.92)
    : isSubPlan
    ? product.id === 'mach-jl05'
      ? 506
      : 681
    : product.price;

  const handleQuickAdd = () => {
    addItem({
      key: `${product.id}-${selectedOption}`,
      productId: product.id,
      name: product.name,
      image: product.img,
      unitPrice: displayPrice,
      variantLabel: selectedOption || product.subCategory,
      isSubscription: isSubPlan,
      category: 'capsules-machines',
    });
  };

  return (
    <div
      data-testid={`card-capsule-machine-${product.id}`}
      className="bg-white border border-[#eae6df] rounded-2xl overflow-hidden group hover:shadow-[0_12px_36px_rgba(0,0,0,0.09)] hover:-translate-y-1 transition-all duration-300 relative flex flex-col"
    >
      {product.badge && (
        <div
          className={`absolute top-3 left-3 z-10 text-[11px] font-bold tracking-[.06em] px-2.5 py-1 rounded-full uppercase ${
            product.badgeTone === 'green' || product.badgeTone === 'new'
              ? 'bg-[#00B18F] text-[#0D0D0D]'
              : 'bg-[#231712] text-white'
          }`}
        >
          {product.badge}
        </div>
      )}

      <div className="h-[200px] bg-[#F7F4EF] p-4 flex items-center justify-center">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-1">
          <span className="text-[12px] font-bold tracking-[.05em] uppercase text-[#6B6B6B] truncate">
            {product.subCategory}
          </span>
          <span className="inline-flex items-center gap-1 text-[12px] font-bold text-[#0D0D0D] shrink-0">
            <Star size={13} className="fill-[#C8A96E] text-[#8A6828]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#6B6B6B]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className="text-[20px] font-bold text-[#0D0D0D] mb-1.5 leading-snug">
          {product.name}
        </h3>

        {product.notes && (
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
        )}

        {product.options && (
          <div className="flex flex-col gap-1.5 mb-4 pt-2.5 border-t border-[#f0ede8]">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(opt)}
                className={`text-[12px] font-bold py-1.5 px-2.5 rounded-md border text-left transition-colors ${
                  selectedOption === opt
                    ? 'bg-[#231712] border-[#231712] text-white'
                    : 'bg-white border-[#dcd7cf] text-[#4A4742] hover:border-[#231712]'
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        <div className="mt-auto">
          <div className="flex items-center justify-between gap-2 mb-2">
            <div>
              <span className="text-[18px] font-extrabold text-[#0D0D0D] tabular-nums">
                {formatDhs(displayPrice)}
              </span>
              {isSubPlan && (
                <span className="text-[12px] font-semibold text-[#6B6B6B] ml-1">/mo</span>
              )}
            </div>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-[#231712] text-white rounded-lg text-[12px] font-bold tracking-[.05em] px-4 py-2.5 uppercase hover:bg-[#3A271F] transition-colors shrink-0"
              data-testid={`button-quick-add-${product.id}`}
            >
              ADD TO CART
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[11px] text-[#555] pt-2 border-t border-[#f4f1ec]">
            <ShieldCheck size={13} className="text-[#007A62] shrink-0" />
            <span>UAE warranty &amp; 48-hour service guarantee</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CapsulesMachinesSection() {
  return (
    <section id="capsules-machines" className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-[12px] font-bold tracking-[.12em] uppercase text-[#007A62] mb-2">
              <Coffee size={14} />
              <span>Convenience &amp; Hardware</span>
            </div>
            <h2 className="text-[36px] md:text-[42px] font-bold text-[#0D0D0D] leading-tight">
              Capsules, Drip &amp; <em className="text-[#8A6828] italic">Machines</em>
            </h2>
          </div>
          <p className="text-[14px] text-[#555] max-w-[440px]">
            Specialty pods, single-serve drip boxes, and bean-to-cup espresso machines — buy outright or start a monthly subscription.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CAPSULES_MACHINES_PRODUCTS.map(product => (
            <CapsuleMachineCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

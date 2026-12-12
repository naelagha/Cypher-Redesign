import { useState } from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { CAPSULES_MACHINES_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { StampTag } from '@/components/RoasterStamp';

function CapsuleMachineCard({ product, featured = false }: { product: SimpleProduct; featured?: boolean }) {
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
    <article
      data-testid={`card-capsule-machine-${product.id}`}
      className={`bg-[#FAF8F4] border border-[#231712]/10 rounded-[12px] overflow-hidden relative flex transition-colors hover:border-[#231712]/28 shadow-[0_1px_2px_rgba(35,23,18,0.03)] ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <StampTag tone={product.badgeTone === 'green' || product.badgeTone === 'new' ? 'accent' : 'ink'}>
            {product.badge}
          </StampTag>
        </div>
      )}

      <div
        className={`${
          featured ? 'md:w-[44%] h-[220px] md:h-auto' : 'h-[185px]'
        } bg-[#EFE9DF] p-5 flex items-center justify-center shrink-0 border-b ${
          featured ? 'md:border-b-0 md:border-r' : ''
        } border-[#231712]/8`}
      >
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex items-center justify-between gap-2 mb-2">
          <StampTag tone="muted">{product.subCategory}</StampTag>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#231712] shrink-0">
            <Star size={13} strokeWidth={1.75} className="fill-[#231712] text-[#231712]" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#6B645C]">({product.reviewCount})</span>
          </span>
        </div>

        <h3 className={`font-display font-bold text-[#231712] mb-1.5 leading-snug ${featured ? 'text-[24px]' : 'text-[19px]'}`}>
          {product.name}
        </h3>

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
          <div className="flex flex-col gap-1.5 mb-4 pt-2.5 border-t border-[#231712]/8">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(opt)}
                className={`text-[12px] font-semibold py-1.5 px-2.5 rounded-[6px] border text-left transition-colors ${
                  selectedOption === opt
                    ? 'bg-[#231712] border-[#231712] text-white'
                    : 'bg-white border-[#231712]/16 text-[#4A423B] hover:border-[#231712]'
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
              <span className="text-[18px] font-bold text-[#231712] tabular-nums">
                {formatDhs(displayPrice)}
              </span>
              {isSubPlan && (
                <span className="text-[12px] font-medium text-[#6B645C] ml-1">/mo</span>
              )}
            </div>
            <button
              type="button"
              onClick={handleQuickAdd}
              className="bg-[#231712] text-white rounded-[8px] text-[12px] font-semibold px-4 py-2.5 hover:bg-[#3A271F] transition-colors shrink-0"
              data-testid={`button-quick-add-${product.id}`}
            >
              Add to cart
            </button>
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-[#574E45] pt-2 border-t border-[#231712]/8">
            <ShieldCheck size={13} strokeWidth={1.75} className="text-[#231712] shrink-0" />
            <span>UAE warranty &amp; 48-hour service guarantee</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CapsulesMachinesSection() {
  const capsules = CAPSULES_MACHINES_PRODUCTS.slice(0, 2);
  const machines = CAPSULES_MACHINES_PRODUCTS.slice(2);

  return (
    <section id="capsules-machines" className="bg-[#FAF8F4] py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[14px] font-medium text-[#574E45] mb-1.5">
              Convenience &amp; espresso hardware
            </p>
            <h2 className="font-display text-[36px] md:text-[44px] font-extrabold text-[#231712] leading-[1.06]">
              Capsules, Drip &amp; Machines
            </h2>
          </div>
          <p className="text-[14px] text-[#574E45] max-w-[440px]">
            Specialty pods, single-serve drip boxes, and bean-to-cup espresso machines — buy outright or start a monthly subscription.
          </p>
        </div>

        {/* Asymmetric 2-tier layout: 2 featured horizontal machine offers + 2 compact capsule/drip cards */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 flex flex-col gap-6">
            {machines.map(product => (
              <CapsuleMachineCard key={product.id} product={product} featured />
            ))}
          </div>
          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
            {capsules.map(product => (
              <CapsuleMachineCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

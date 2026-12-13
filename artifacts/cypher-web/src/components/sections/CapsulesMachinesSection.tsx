import { useState } from 'react';
import { Star, ShieldCheck } from 'lucide-react';
import { Link } from 'wouter';
import { CAPSULES_MACHINES_PRODUCTS, SimpleProduct, formatDhs } from '@/lib/catalog';
import { useCart } from '@/context/CartContext';
import { StampTag, ArabicKicker } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import { ProductStage, stageAccentFor } from '@/components/ProductStage';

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
      className={`bg-[#FBF5EA] border border-black/12 rounded-[4px] overflow-hidden relative flex transition-colors hover:border-black/35 ${
        featured ? 'flex-col md:flex-row' : 'flex-col'
      }`}
    >
      {product.badge && (
        <div className="absolute top-3 left-3 z-10">
          <StampTag tone={product.badgeTone === 'green' || product.badgeTone === 'new' ? 'gold' : 'ink'}>
            {product.badge}
          </StampTag>
        </div>
      )}

      <div
        className={`${
          featured ? 'md:w-[44%] h-[220px] md:h-auto bg-[#334FB4]' : 'h-[185px] bg-[#F4EBDB]'
        } relative overflow-hidden p-5 flex items-center justify-center shrink-0 border-b ${
          featured ? 'md:border-b-0 md:border-r' : ''
        } border-black/12`}
      >
        {featured
          ? <ProductStage accent="#F6B50B" tone="dark" />
          : <ProductStage accent={stageAccentFor(product.id)} />}
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-contain relative z-10 drop-shadow-[0_6px_10px_rgba(0,0,0,0.14)]"
          loading="lazy"
        />
      </div>

      <div className="p-5 flex flex-col flex-1">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <StampTag tone="muted">{product.subCategory}</StampTag>
          <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-black shrink-0">
            <Star size={13} strokeWidth={1.75} className="fill-black text-black" />
            {product.rating.toFixed(1)}
            <span className="font-normal text-[#45494B]">({product.reviewCount})</span>
          </span>
        </div>

        {featured ? (
          <Link
            href={`/machine/${product.id.replace(/^mach-/, '')}`}
            className="font-display text-black uppercase mb-1 leading-snug text-[22px] block hover:text-[#334FB4] transition-colors"
            data-testid={`link-machine-${product.id}`}
          >
            {product.name}
          </Link>
        ) : (
          <h3 className="font-display text-black uppercase mb-1.5 leading-snug text-[18px]">
            {product.name}
          </h3>
        )}
        {featured && (
          <Link
            href={`/machine/${product.id.replace(/^mach-/, '')}`}
            className="mb-2 inline-flex items-center gap-1 font-stamp text-[11px] uppercase tracking-[.04em] text-[#334FB4] underline underline-offset-4 decoration-2 hover:text-black"
          >
            Full specs &amp; details →
          </Link>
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
          <div className="flex flex-col gap-1.5 mb-4 pt-2.5 border-t border-black/10">
            {product.options.map(opt => (
              <button
                key={opt}
                type="button"
                onClick={() => setSelectedOption(opt)}
                className={`text-[12px] font-semibold py-2 px-2.5 rounded-[3px] border-2 border-black text-left transition-transform duration-100 ${
                  selectedOption === opt
                    ? 'bg-black text-[#F4EBDB] translate-x-[2px] translate-y-[2px] shadow-none'
                    : 'bg-[#FBF5EA] text-black shadow-[2px_2px_0_rgba(0,0,0,0.9)] hover:-translate-y-[1px]'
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
              <span className="text-[18px] font-bold text-black tabular-nums">
                {formatDhs(displayPrice)}
              </span>
              {isSubPlan && (
                <span className="text-[12px] font-medium text-[#45494B] ml-1">/mo</span>
              )}
            </div>
            <StampButton as="button" onClick={handleQuickAdd} tone="ink" size="sm" className="shrink-0" data-testid={`button-quick-add-${product.id}`}>
              Add to cart
            </StampButton>
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-[#45494B] pt-2 border-t border-black/10">
            <ShieldCheck size={13} strokeWidth={1.75} className="text-black shrink-0" />
            <span>UAE warranty &amp; 48-hour service guarantee</span>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CapsulesMachinesSection() {
  const capsules = CAPSULES_MACHINES_PRODUCTS.slice(0, 2); // capsules + drip box
  const machines = CAPSULES_MACHINES_PRODUCTS.slice(2);    // JL05 + JL10 Pro

  return (
    <>
      {/* Band 1 — Convenience: capsules + drip (same impulse buy, grouped) */}
      <section id="capsules-drip" className="bg-[#FBF5EA] py-20 px-6 md:px-12 border-b border-black/12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <ArabicKicker ar="كبسولات ونقط" en="Grab-and-go · zero friction" />
              <h2 className="font-display text-[36px] md:text-[44px] text-black uppercase leading-[1.02]">
                Capsules &amp; Drip
              </h2>
            </div>
            <p className="text-[14px] text-[#45494B] max-w-[440px]">
              The same Cypher roast, single-serve. Nespresso®-compatible pods and pour-over drip sachets — no grinder, no machine, nothing to clean.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {capsules.map(product => (
              <CapsuleMachineCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Band 2 — Machines: durable hardware, tied to The Cypher Club */}
      <section id="machines" className="bg-[#F4EBDB] py-20 px-6 md:px-12 border-b border-black/12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <ArabicKicker ar="مكائن الإسبريسو" en="Bean-to-cup hardware" />
              <h2 className="font-display text-[36px] md:text-[44px] text-black uppercase leading-[1.02]">
                Espresso Machines
              </h2>
            </div>
            <p className="text-[14px] text-[#45494B] max-w-[460px]">
              Bean-to-cup machines built for daily specialty espresso at home. Buy outright, or get the machine on a Cypher Club plan and keep it fed.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {machines.map(product => (
              <CapsuleMachineCard key={product.id} product={product} featured />
            ))}
          </div>

          {/* Machine + coffee, one subscription — the strongest story */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-4 border-2 border-black bg-[#FBF5EA] rounded-[4px] p-5 shadow-[4px_4px_0_rgba(0,0,0,0.9)]">
            <p className="text-[14px] text-black font-semibold flex-1 leading-snug">
              Machine + coffee, one subscription — pair any machine with a Cypher Club plan and never run out.
            </p>
            <StampButton href="/subscription" tone="green" size="sm" className="shrink-0">
              Explore the Club
            </StampButton>
          </div>
        </div>
      </section>
    </>
  );
}

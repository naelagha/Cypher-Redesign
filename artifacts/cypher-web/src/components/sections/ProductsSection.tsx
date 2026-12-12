import { useState } from 'react';
import { COFFEE_PRODUCTS } from '@/lib/catalog';
import CoffeeProductCard from '@/components/CoffeeProductCard';

const tabs = [
  { label: 'All roasts', value: 'all' },
  { label: 'Single origin', value: 'single' },
  { label: 'Blends', value: 'blend' },
  { label: 'Light roast', value: 'light' },
  { label: 'Medium roast', value: 'medium' },
  { label: 'Specialty', value: 'specialty' },
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered =
    activeTab === 'all'
      ? COFFEE_PRODUCTS
      : COFFEE_PRODUCTS.filter(p => p.tags.includes(activeTab));

  return (
    <section id="shop-coffee" className="bg-[#FAF8F4] py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-4">
          <div>
            <p className="text-[14px] font-medium text-[#574E45] mb-1.5">
              Fresh from the roastery in Dubai
            </p>
            <h2 className="font-display text-[36px] md:text-[44px] font-extrabold text-[#231712] leading-[1.06]">
              Shop coffee beans
            </h2>
          </div>
          <p className="text-[14px] text-[#574E45] max-w-[420px]">
            Choose your bag weight, grind profile, and one-time or Subscribe &amp; Save 10% directly on any roast.
          </p>
        </div>

        {/* Quiet underline filter bar — no pills */}
        <div
          className="flex items-center gap-6 overflow-x-auto border-b border-[#231712]/12 mb-9"
          role="tablist"
          aria-label="Filter coffee beans"
        >
          {tabs.map(tab => {
            const active = activeTab === tab.value;
            return (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.value)}
                data-testid={`filter-tab-${tab.value}`}
                className={`text-[14px] font-semibold pb-3 -mb-px border-b-2 transition-colors whitespace-nowrap ${
                  active
                    ? 'border-[#231712] text-[#231712]'
                    : 'border-transparent text-[#6B645C] hover:text-[#231712]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(product => (
            <CoffeeProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}

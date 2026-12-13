import { useState, useEffect } from 'react';
import { COFFEE_PRODUCTS } from '@/lib/catalog';
import CoffeeProductCard from '@/components/CoffeeProductCard';
import { ArabicKicker } from '@/components/RoasterStamp';

// Mega-menu / wayfinding deep-link hashes that preselect a coffee filter and scroll here.
const HASH_FILTERS: Record<string, string> = {
  '#coffee-single': 'single',
  '#coffee-blend': 'blend',
  '#coffee-light': 'light',
  '#coffee-medium': 'medium',
  '#coffee-specialty': 'specialty',
  '#coffee-all': 'all',
};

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

  useEffect(() => {
    const apply = () => {
      const filter = HASH_FILTERS[window.location.hash];
      if (filter) {
        setActiveTab(filter);
        document.getElementById('shop-coffee')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };
    apply();
    window.addEventListener('hashchange', apply);
    return () => window.removeEventListener('hashchange', apply);
  }, []);

  const filtered =
    activeTab === 'all'
      ? COFFEE_PRODUCTS
      : COFFEE_PRODUCTS.filter(p => p.tags.includes(activeTab));

  return (
    <section id="shop-coffee" className="bg-[#FBF5EA] py-20 px-6 md:px-12 border-b border-black/12">
      <div className="max-w-[1400px] mx-auto">
        <div data-reveal className="flex flex-col md:flex-row md:items-end justify-between mb-7 gap-4">
          <div>
            <ArabicKicker ar="قهوة مختصة" en="Fresh from the roastery in Dubai" />
            <h2 className="font-display text-[36px] md:text-[44px] text-black uppercase leading-[1.02]">
              Shop Coffee Beans
            </h2>
          </div>
          <p className="text-[14px] text-[#45494B] max-w-[420px]">
            Choose your bag weight, grind profile, and one-time or Subscribe &amp; Save 10% directly on any roast.
          </p>
        </div>

        {/* Quiet underline filter bar — zero pills */}
        <div
          className="flex items-center gap-6 overflow-x-auto border-b border-black/15 mb-9"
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
                    ? 'border-black text-black'
                    : 'border-transparent text-[#45494B] hover:text-black'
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

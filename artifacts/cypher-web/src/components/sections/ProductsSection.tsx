import { useState } from 'react';
import { COFFEE_PRODUCTS } from '@/lib/catalog';
import CoffeeProductCard from '@/components/CoffeeProductCard';

const tabs = [
  { label: 'ALL', value: 'all' },
  { label: 'SINGLE ORIGIN', value: 'single' },
  { label: 'BLENDS', value: 'blend' },
  { label: 'LIGHT ROAST', value: 'light' },
  { label: 'MEDIUM ROAST', value: 'medium' },
  { label: 'SPECIALTY', value: 'specialty' },
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState('all');

  const filtered =
    activeTab === 'all'
      ? COFFEE_PRODUCTS
      : COFFEE_PRODUCTS.filter(p => p.tags.includes(activeTab));

  return (
    <section id="shop-coffee" className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <p className="text-[12px] font-bold tracking-[.12em] uppercase text-[#007A62] mb-2">
              Fresh from the Roastery · Dubai, UAE
            </p>
            <h2 className="text-[36px] md:text-[42px] font-bold text-[#0D0D0D] leading-tight">
              Shop <em className="text-[#8A6828] italic">Coffee Beans</em>
            </h2>
          </div>
          <p className="text-[14px] text-[#555] max-w-[420px]">
            Pick your weight, grind, and one-time or Subscribe &amp; Save 10% directly on any bag.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.value}
              type="button"
              onClick={() => setActiveTab(tab.value)}
              data-testid={`filter-tab-${tab.value}`}
              className={`text-[12px] font-bold tracking-[.06em] px-4 py-2 rounded-full border-[1.5px] transition-colors uppercase ${
                activeTab === tab.value
                  ? 'bg-[#231712] border-[#231712] text-white'
                  : 'bg-white border-[#e0dbd3] text-[#4A4742] hover:border-[#231712] hover:text-[#231712]'
              }`}
            >
              {tab.label}
            </button>
          ))}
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

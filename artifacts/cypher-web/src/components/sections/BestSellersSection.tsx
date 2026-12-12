import { COFFEE_PRODUCTS } from '@/lib/catalog';
import CoffeeProductCard from '@/components/CoffeeProductCard';
import { Award, Flame, Sparkles } from 'lucide-react';

export default function BestSellersSection() {
  const featuredItems = COFFEE_PRODUCTS.filter(p => p.featured);

  return (
    <section
      id="best-sellers"
      className="bg-[#F7F4EF] py-16 md:py-20 px-6 md:px-12 border-b border-[#e8e4de]"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 text-[12px] font-bold tracking-[.12em] uppercase text-[#007A62] mb-2">
              <Flame size={14} />
              <span>Most Loved Roasts &amp; New Harvests</span>
            </div>
            <h2 className="text-[36px] md:text-[44px] font-bold text-[#0D0D0D] leading-tight">
              Best Sellers &amp; <em className="text-[#8A6828] italic">Featured Offers</em>
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-[13px] text-[#555]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Award size={15} className="text-[#007A62]" />
              SCA 85+ Specialty Grade
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Sparkles size={15} className="text-[#8A6828]" />
              Roasted in Dubai Weekly
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredItems.map(product => (
            <CoffeeProductCard key={product.id} product={product} featured />
          ))}
        </div>
      </div>
    </section>
  );
}

import { COFFEE_PRODUCTS } from '@/lib/catalog';
import CoffeeProductCard from '@/components/CoffeeProductCard';
import { Award, Flame } from 'lucide-react';

export default function BestSellersSection() {
  const featuredItems = COFFEE_PRODUCTS.filter(p => p.featured);
  const [heroProduct, ...sideProducts] = featuredItems;

  return (
    <section
      id="best-sellers"
      className="bg-[#F5F1E9] py-16 md:py-20 px-6 md:px-12 border-b border-[#231712]/10"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <p className="text-[14px] font-medium text-[#574E45] mb-1.5">
              Most loved roasts &amp; seasonal harvests
            </p>
            <h2 className="font-display text-[36px] md:text-[46px] font-extrabold text-[#231712] leading-[1.06]">
              Best sellers &amp; featured offers
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-[#574E45]">
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Award size={15} strokeWidth={1.75} className="text-[#231712]" />
              SCA 85+ specialty grade
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium">
              <Flame size={15} strokeWidth={1.75} className="text-[#231712]" />
              Roasted in Dubai weekly
            </span>
          </div>
        </div>

        {/* Asymmetric editorial rhythm: 1 large hero offer beside 2 paired best sellers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {heroProduct && (
            <div className="lg:col-span-6">
              <CoffeeProductCard product={heroProduct} variant="hero" />
            </div>
          )}

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {sideProducts.map(product => (
              <CoffeeProductCard key={product.id} product={product} variant="compact" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

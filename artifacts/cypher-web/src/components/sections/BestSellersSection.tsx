import { COFFEE_PRODUCTS } from '@/lib/catalog';
import CoffeeProductCard from '@/components/CoffeeProductCard';
import { ArabicKicker } from '@/components/RoasterStamp';
import { BotanicalCoffeeBranch, SparkleMark } from '@/components/PrintAccents';
import { Award, Flame } from 'lucide-react';

export default function BestSellersSection() {
  const featuredItems = COFFEE_PRODUCTS.filter(p => p.featured);
  const [heroProduct, ...sideProducts] = featuredItems;

  return (
    <section
      id="best-sellers"
      className="bg-[#F4EBDB] py-16 md:py-20 px-6 md:px-12 border-b border-black/12"
    >
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <ArabicKicker ar="الأكثر مبيعاً" en="Most loved roasts & new harvests" />
            <div className="flex items-center gap-3">
              <h2 className="font-display text-[36px] md:text-[46px] text-black uppercase leading-[1.02]">
                Best Sellers &amp; Offers
              </h2>
              <SparkleMark size={16} className="text-black hidden sm:inline-block" />
              <BotanicalCoffeeBranch className="w-8 h-9 text-[#334FB4]/80 hidden sm:inline-block" />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-[13px] text-[#45494B]">
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Award size={15} strokeWidth={1.75} className="text-black" />
              SCA 85+ specialty grade
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <Flame size={15} strokeWidth={1.75} className="text-black" />
              Roasted in Dubai weekly
            </span>
          </div>
        </div>

        {/* Colour-blocked asymmetric rhythm: #1 hero bean on Cypher green block beside 2 compact best sellers */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {heroProduct && (
            <div className="lg:col-span-6">
              <CoffeeProductCard product={heroProduct} variant="hero" blockAccent="green" />
            </div>
          )}

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {sideProducts.map((product, idx) => (
              <CoffeeProductCard
                key={product.id}
                product={product}
                variant="compact"
                blockAccent={idx === 0 ? 'cobalt' : 'none'}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

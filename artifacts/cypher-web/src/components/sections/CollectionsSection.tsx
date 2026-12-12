import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { formatFromDhs } from '@/lib/catalog';

const collections = [
  {
    id: 1,
    label: 'Single Origins',
    sub: 'Traceable · Terroir-driven',
    priceFrom: 65,
    href: '#shop-coffee',
    img: 'https://www.bycypher.com/cdn/shop/files/CHANZO_2025_-_250g.png',
  },
  {
    id: 2,
    label: 'Teas & Matcha',
    sub: 'Oolongs · Yuzu Black · Uji Matcha',
    priceFrom: 72,
    href: '#tea-matcha',
    img: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: 3,
    label: 'Capsules & Drip Box',
    sub: 'Brew anywhere · Zero friction',
    priceFrom: 37,
    href: '#capsules-machines',
    img: 'https://www.bycypher.com/cdn/shop/files/CYPHERDRIPCOFFEEBOX.png',
  },
];

export default function CollectionsSection() {
  return (
    <section className="bg-[#FAF8F4] py-20 px-6 md:px-12 border-b border-[#231712]/10">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-end justify-between mb-8">
          <h2 className="font-display text-[36px] md:text-[42px] font-extrabold text-[#231712]">
            Shop by collection
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {collections.map(col => (
            <CollectionTile key={col.id} col={col} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CollectionTile({ col }: { col: (typeof collections)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <a
      href={col.href}
      className="relative rounded-[12px] overflow-hidden h-[300px] block group border border-[#231712]/12"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`collection-tile-${col.id}`}
    >
      <img
        src={col.img}
        alt={col.label}
        className="w-full h-full object-cover bg-[#EFE9DF]"
        loading="lazy"
      />
      <div
        className="absolute inset-0 flex flex-col items-start justify-end p-6 transition-colors duration-300"
        style={{ background: hovered ? 'rgba(20,18,16,0.68)' : 'rgba(20,18,16,0.52)' }}
      >
        <div className="font-display text-[28px] font-extrabold text-[#FAF8F4] leading-tight mb-1">
          {col.label}
        </div>
        <div className="text-[13px] text-[#E6E0D6] mb-1">{col.sub}</div>
        <div className="font-stamp text-[12px] text-[#FAF8F4]/90 mb-4">
          {formatFromDhs(col.priceFrom)}
        </div>
        <span className="inline-flex items-center gap-1.5 bg-[#231712] border border-white/20 text-[#FAF8F4] px-4 py-2 rounded-[8px] text-[13px] font-semibold group-hover:bg-[#3A271F] transition-colors">
          <span>Explore</span>
          <ArrowRight size={14} strokeWidth={1.75} />
        </span>
      </div>
    </a>
  );
}

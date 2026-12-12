import { useState } from 'react';
import { formatFromDhs } from '@/lib/catalog';

const collections = [
  {
    id: 1,
    label: 'Single Origins',
    sub: 'Traceable · Terroir-Driven',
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
    sub: 'Brew Anywhere · Zero Friction',
    priceFrom: 37,
    href: '#capsules-machines',
    img: 'https://www.bycypher.com/cdn/shop/files/CYPHERDRIPCOFFEEBOX.png',
  },
];

export default function CollectionsSection() {
  return (
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center mb-8">
          <h2 className="text-[36px] md:text-[40px] font-bold text-[#0D0D0D]">
            Shop by <em className="text-[#8A6828] italic">Collection</em>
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
      className="relative rounded-2xl overflow-hidden h-[300px] block group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`collection-tile-${col.id}`}
    >
      <img
        src={col.img}
        alt={col.label}
        className="w-full h-full object-cover bg-[#F7F4EF] group-hover:scale-105 transition-transform duration-500"
        loading="lazy"
      />
      <div
        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center transition-all duration-300"
        style={{ background: hovered ? 'rgba(13,13,13,0.62)' : 'rgba(13,13,13,0.48)' }}
      >
        <div className="text-[28px] font-bold text-white mb-1">{col.label}</div>
        <div className="text-[12px] text-white/90 tracking-[.06em] uppercase mb-1.5">
          {col.sub}
        </div>
        <div className="text-[13px] font-bold text-[#C8A96E] mb-4">
          {formatFromDhs(col.priceFrom)}
        </div>
        <span className="bg-[#231712] border border-white/25 text-white px-5 py-2 rounded-full text-[12px] font-bold tracking-[.06em] uppercase group-hover:bg-[#3A271F] transition-colors">
          EXPLORE →
        </span>
      </div>
    </a>
  );
}

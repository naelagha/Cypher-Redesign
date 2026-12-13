import { useState } from 'react';
import { formatFromDhs } from '@/lib/catalog';
import { ArabicKicker } from '@/components/RoasterStamp';
import { cdnImg, cdnSrcSet } from '@/lib/img';

const collections = [
  {
    id: 1,
    label: 'Single Origins',
    sub: 'Traceable · Terroir-driven',
    priceFrom: 65,
    href: '/#shop-coffee',
    accent: '#00B18F',
    img: 'https://www.bycypher.com/cdn/shop/files/CHANZO_2025_-_250g.png',
  },
  {
    id: 2,
    label: 'Teas & Matcha',
    sub: 'Oolongs · Yuzu Black · Uji Matcha',
    priceFrom: 72,
    href: '/#tea-matcha',
    accent: '#334FB4',
    img: 'https://www.bycypher.com/cdn/shop/files/40G_KEWEL_MATCHA_FRONTVIEW_1.png?width=600',
  },
  {
    id: 3,
    label: 'Capsules & Drip',
    sub: 'Brew anywhere · Zero friction',
    priceFrom: 37,
    href: '/#capsules-drip',
    accent: '#F6B50B',
    img: 'https://www.bycypher.com/cdn/shop/files/CYPHERDRIPCOFFEEBOX.png',
  },
];

export default function CollectionsSection() {
  return (
    <section className="bg-[#F4EBDB] py-20 px-6 md:px-12 border-b border-black/12">
      <div className="max-w-[1400px] mx-auto">
        <div className="mb-8">
          <ArabicKicker ar="المجموعات" en="Explore the roastery" />
          <h2 className="font-display text-[36px] md:text-[42px] text-black uppercase">
            Shop by Collection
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
      className="relative rounded-[4px] overflow-hidden h-[300px] block group border border-black/15"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`collection-tile-${col.id}`}
    >
      <img
        src={cdnImg(col.img, 560)}
        srcSet={cdnSrcSet(col.img, [280, 420, 560])}
        sizes="(max-width: 640px) 90vw, 360px"
        alt={col.label}
        className="w-full h-full object-contain object-[center_38%] bg-[#FBF5EA] p-6"
        loading="lazy"
      />
      <div
        className="absolute inset-0 flex flex-col items-start justify-end p-6 transition-opacity duration-300"
        style={{
          background:
            'linear-gradient(to top, rgba(0,0,0,0.82) 0%, rgba(0,0,0,0.42) 42%, rgba(0,0,0,0.05) 100%)',
          opacity: hovered ? 1 : 0.92,
        }}
      >
        <div className="w-10 h-1.5 mb-3 rounded-[2px]" style={{ backgroundColor: col.accent }} />
        <div className="font-display text-[26px] text-[#FBF5EA] uppercase leading-tight mb-1">
          {col.label}
        </div>
        <div className="text-[13px] text-[#FBF5EA]/85 mb-1">{col.sub}</div>
        <div className="font-stamp text-[12px] text-[#F6B50B] mb-4">
          {formatFromDhs(col.priceFrom)}
        </div>
        <span className="inline-flex w-fit items-center bg-black border-2 border-black text-[#F4EBDB] px-4 py-2 rounded-[3px] font-stamp text-[12px] uppercase tracking-[0.04em] shadow-[3px_3px_0_rgba(0,0,0,0.45)] transition-transform duration-100 group-hover:-translate-y-[1px]">
          Explore
        </span>
      </div>
    </a>
  );
}

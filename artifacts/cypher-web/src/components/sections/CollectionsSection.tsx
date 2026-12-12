import { useState } from 'react';

const collections = [
  {
    id: 1,
    label: "Single Origins",
    sub: "Traceable · Terroir-Driven",
    img: "CHANZO_2025_-_250g.png"
  },
  {
    id: 2,
    label: "Blends",
    sub: "Balanced · Everyday Favourites",
    img: "HOUSEBLEND-3BROZ.png"
  },
  {
    id: 3,
    label: "Drip Box",
    sub: "Brew Anywhere · No Equipment",
    img: "CYPHERDRIPCOFFEEBOX.png"
  }
];

export default function CollectionsSection() {
  return (
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-center mb-8">
          <h2 className="font-serif text-[40px] font-semibold text-[#0D0D0D]">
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

function CollectionTile({ col }: { col: typeof collections[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative rounded-xl overflow-hidden h-[300px] cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`collection-tile-${col.id}`}
    >
      <img
        src={`https://www.bycypher.com/cdn/shop/files/${col.img}`}
        alt={col.label}
        className="w-full h-full object-contain bg-[#F7F4EF]"
      />
      <div
        className="absolute inset-0 flex flex-col items-center justify-center transition-all duration-300"
        style={{ background: hovered ? 'rgba(0,0,0,0.5)' : 'rgba(0,0,0,0.35)' }}
      >
        <div className="font-serif text-[28px] font-semibold text-white mb-2">{col.label}</div>
        <div className="text-[12px] text-white/80 tracking-[.06em] uppercase mb-3">{col.sub}</div>
        <button
          className="bg-white/20 backdrop-blur-sm border border-white/40 text-white px-5 py-2 rounded-full text-[12px] font-semibold hover:bg-white/30 transition-colors"
          data-testid={`button-explore-${col.id}`}
        >
          EXPLORE
        </button>
      </div>
    </div>
  );
}

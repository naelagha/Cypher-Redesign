import { useState } from 'react';

const panels = [
  {
    id: 1,
    name: "Chanzo",
    img: "CHANZO_2025_-_250g.png",
    badge: "SINGLE ORIGIN · LIGHT",
    origin: "Uganda · Washed",
    notes: ["Black Tea", "Bergamot", "Lemon"],
    price: "AED 65"
  },
  {
    id: 2,
    name: "Guji",
    img: "GUJI2026.png",
    badge: "SINGLE ORIGIN · LIGHT-MEDIUM",
    origin: "Ethiopia · Natural",
    notes: ["Blueberry", "Jasmine", "Dark Chocolate"],
    price: "AED 65"
  },
  {
    id: 3,
    name: "Mesele",
    img: "MESELE.png",
    badge: "PREMIUM · LIGHT",
    origin: "Ethiopia · Natural",
    notes: ["Raspberry", "Rose", "Caramel"],
    price: "AED 80"
  },
  {
    id: 4,
    name: "Il Fenomeno",
    img: "BRAZIL-ILFENOMENO.png",
    badge: "SINGLE ORIGIN · MEDIUM",
    origin: "Brazil · Natural",
    notes: ["Hazelnut", "Milk Chocolate", "Brown Sugar"],
    price: "AED 65"
  }
];

export default function FlavourSection() {
  return (
    <section className="bg-[#0D0D0D] py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex items-baseline gap-4 mb-10">
          <h2 className="font-serif text-[42px] font-semibold text-white">
            Know Your <em className="text-[#C8A96E] italic">Flavour</em>
          </h2>
          <a href="#" className="ml-auto font-sans text-[12px] font-semibold tracking-[.06em] text-[#00B18F] hover:text-[#009478] uppercase shrink-0">
            TAKE THE COFFEE QUIZ ↗
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-[2px]">
          {panels.map(panel => (
            <FlavourPanel key={panel.id} panel={panel} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FlavourPanel({ panel }: { panel: typeof panels[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative overflow-hidden min-h-[400px] cursor-pointer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      data-testid={`flavour-panel-${panel.id}`}
    >
      <img
        src={`https://www.bycypher.com/cdn/shop/files/${panel.img}`}
        alt={panel.name}
        className="w-full h-full object-contain absolute inset-0 bg-[#111]"
        style={{ minHeight: 400 }}
      />
      <div
        className="absolute inset-0 flex flex-col justify-end p-8 transition-all duration-300"
        style={{ background: hovered ? 'rgba(0,0,0,0.65)' : 'rgba(0,0,0,0.5)' }}
      >
        <div className="text-[10px] font-bold tracking-[.1em] uppercase text-[#00B18F] mb-2">
          {panel.badge}
        </div>
        <div className="font-serif text-[36px] font-semibold text-white mb-1">{panel.name}</div>
        <div className="text-[13px] text-[#aaa] mb-3">{panel.origin}</div>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {panel.notes.map(note => (
            <span
              key={note}
              className="text-[11px] text-[#ddd] bg-white/10 border border-white/20 px-2.5 py-0.5 rounded-full"
            >
              {note}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[22px] font-bold text-white">{panel.price}</span>
          <button className="bg-[#00B18F] text-white border-none rounded-md font-space text-[11px] font-semibold tracking-[.06em] px-4 py-2.5 uppercase hover:bg-[#009478] transition-colors" data-testid={`button-add-to-cart-${panel.id}`}>
            ADD TO CART
          </button>
        </div>
      </div>
    </div>
  );
}

import { useState } from 'react';

const products = [
  {
    id: 1, name: "Chanzo", img: "CHANZO_2025_-_250g.png", origin: "Single Origin · Uganda",
    process: "Washed · Light", notes: ["Black Tea", "Bergamot", "Lemon"], price: "AED 65",
    badge: "LIGHT", badgeColor: "bg-[#00B18F]", tags: ["single", "light"]
  },
  {
    id: 2, name: "Guji", img: "GUJI2026.png", origin: "Single Origin · Ethiopia",
    process: "Natural · Light-Medium", notes: ["Blueberry", "Jasmine", "Dark Chocolate"], price: "AED 65",
    badge: "SPECIALTY", badgeColor: "bg-[#C8A96E]", tags: ["single", "light", "specialty"]
  },
  {
    id: 3, name: "Mesele", img: "MESELE.png", origin: "Single Origin · Ethiopia",
    process: "Natural · Light", notes: ["Raspberry", "Rose", "Caramel"], price: "AED 80",
    badge: "PREMIUM", badgeColor: "bg-[#C8A96E]", tags: ["single", "light", "specialty"]
  },
  {
    id: 4, name: "Il Fenomeno", img: "BRAZIL-ILFENOMENO.png", origin: "Single Origin · Brazil",
    process: "Natural · Medium", notes: ["Hazelnut", "Milk Chocolate", "Brown Sugar"], price: "AED 65",
    badge: null, badgeColor: null, tags: ["single", "medium"]
  },
  {
    id: 5, name: "Magnifico", img: "MAGNIFICO.png", origin: "Single Origin · Brazil",
    process: "Natural · Medium", notes: ["Almond", "Toffee", "Dark Cherry"], price: "AED 65",
    badge: null, badgeColor: null, tags: ["single", "medium"]
  },
  {
    id: 6, name: "Kief", img: "WEBSITETEMPLATE_KIEF.png", origin: "Single Origin · Burundi",
    process: "Washed · Medium", notes: ["Plum", "Red Apple", "Brown Sugar"], price: "AED 65",
    badge: "LIMITED", badgeColor: "bg-[#0D0D0D]", tags: ["single", "medium", "specialty"]
  },
  {
    id: 7, name: "3BRoz", img: "HOUSEBLEND-3BROZ.png", origin: "Signature Blend",
    process: "Espresso Blend · Medium", notes: ["Dark Chocolate", "Caramel", "Nuts"], price: "AED 58",
    badge: null, badgeColor: null, tags: ["blend", "medium"]
  },
  {
    id: 8, name: "Nur Blend", img: "HOUSEBLEND-NURBLEND.png", origin: "House Blend",
    process: "Omni Blend · Light-Med", notes: ["Honey", "Citrus", "Milk Chocolate"], price: "AED 65",
    badge: null, badgeColor: null, tags: ["blend", "light", "specialty"]
  }
];

const tabs = [
  { label: "ALL", value: "all" },
  { label: "SINGLE ORIGIN", value: "single" },
  { label: "BLENDS", value: "blend" },
  { label: "LIGHT ROAST", value: "light" },
  { label: "MEDIUM ROAST", value: "medium" },
  { label: "SPECIALTY", value: "specialty" }
];

export default function ProductsSection() {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = activeTab === "all" ? products : products.filter(p => p.tags.includes(activeTab));

  return (
    <section className="bg-white py-20 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h2 className="font-serif text-[40px] font-semibold text-[#0D0D0D]">
            Shop <em className="text-[#C8A96E] italic">Coffee Beans</em>
          </h2>
          <a href="#" className="font-sans text-[12px] font-semibold tracking-[.06em] text-[#00B18F] hover:text-[#009478] uppercase">
            VIEW ALL →
          </a>
        </div>

        <div className="flex flex-wrap gap-2 mb-8">
          {tabs.map(tab => (
            <button
              key={tab.value}
              onClick={() => setActiveTab(tab.value)}
              data-testid={`filter-tab-${tab.value}`}
              className={`font-space text-[12px] font-semibold tracking-[.06em] px-4 py-2 rounded-full border-[1.5px] transition-colors uppercase ${
                activeTab === tab.value
                  ? "bg-[#00B18F] border-[#00B18F] text-white"
                  : "bg-white border-[#e8e4de] text-[#555] hover:border-[#00B18F] hover:text-[#00B18F]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map(product => (
            <div
              key={product.id}
              data-testid={`card-product-${product.id}`}
              className="bg-white border border-[#f0ede8] rounded-xl overflow-hidden group hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] hover:-translate-y-1 transition-all duration-300 relative flex flex-col"
            >
              {product.badge && (
                <div className={`absolute top-3 left-3 z-10 text-white text-[10px] font-bold tracking-[.06em] px-2 py-1 rounded-full uppercase ${product.badgeColor}`}>
                  {product.badge}
                </div>
              )}
              <div className="h-[200px] bg-[#F7F4EF] p-4 flex items-center justify-center">
                <img
                  src={`https://www.bycypher.com/cdn/shop/files/${product.img}`}
                  alt={product.name}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-4 flex flex-col flex-1">
                <div className="text-[10px] font-bold tracking-[.08em] uppercase text-[#888] mb-1">{product.origin}</div>
                <h3 className="font-serif text-[20px] font-semibold text-[#0D0D0D] mb-0.5">{product.name}</h3>
                <div className="text-[12px] text-[#999] mb-2.5">{product.process}</div>
                <div className="flex flex-wrap gap-1 mb-4">
                  {product.notes.map(note => (
                    <span key={note} className="text-[10px] text-[#666] bg-[#F7F4EF] border border-[#e8e4de] px-2 py-0.5 rounded-full">
                      {note}
                    </span>
                  ))}
                </div>
                <div className="mt-auto flex items-center justify-between pt-2">
                  <div className="text-[18px] font-bold text-[#0D0D0D]">{product.price}</div>
                  <button
                    className="bg-[#00B18F] text-white rounded-md font-space text-[11px] font-semibold tracking-[.05em] px-3.5 py-2 uppercase hover:bg-[#009478] transition-colors"
                    data-testid={`button-add-to-cart-${product.id}`}
                  >
                    ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import React from 'react';
import { Search, User, ShoppingBag } from 'lucide-react';
import { Link } from 'wouter';

export default function SiteHeader() {
  return (
    <header className="bg-white border-b border-[#e8e4de] sticky top-0 z-50 px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto flex items-center h-[72px] gap-8">
        <Link href="/" className="shrink-0">
          <img 
            src="https://www.bycypher.com/cdn/shop/files/CYP_new_Logo_2022_1_170x.png?v=1645780332" 
            alt="Cypher Urban Roastery" 
            className="h-[52px] w-auto"
          />
        </Link>

        <nav className="flex-1 flex justify-center gap-2">
          <div className="group relative">
            <Link href="#" className="font-space text-[13px] font-medium tracking-[.06em] uppercase text-[#0D0D0D] px-4 py-2 rounded transition-colors hover:text-[#007A62]">
              SHOP
            </Link>
            
            {/* Mega Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 bg-white border border-[#e8e4de] border-t-[3px] border-t-[#231712] shadow-[0_20px_60px_rgba(0,0,0,0.12)] min-w-[780px] p-8 hidden group-hover:flex gap-8">
              <div className="flex flex-col gap-1 min-w-[160px] border-r border-[#f0ede8] pr-6">
                {['Single Origins', 'Blends', 'Capsules', 'Drip Box', 'Cold Brew', 'Bundles', 'Accessories'].map(cat => (
                  <Link key={cat} href="#" className="font-sans text-[12px] font-semibold tracking-[.06em] uppercase text-[#555] px-3 py-2 rounded transition-colors hover:bg-[#F7F4EF] hover:text-[#007A62] whitespace-nowrap">
                    {cat}
                  </Link>
                ))}
              </div>
              
              <div className="flex-1">
                <div className="grid grid-cols-4 gap-3">
                  {[
                    { name: 'Chanzo', img: 'CHANZO_2025_-_250g.png', price: 'AED 65' },
                    { name: 'Guji Ethiopia', img: 'GUJI2026.png', price: 'AED 65' },
                    { name: 'Mesele', img: 'MESELE.png', price: 'AED 80' },
                    { name: '3BRoz Blend', img: 'HOUSEBLEND-3BROZ.png', price: 'AED 58' },
                    { name: 'Il Fenomeno', img: 'BRAZIL-ILFENOMENO.png', price: 'AED 65' },
                    { name: 'Samyo', img: 'SAMYO2024-2.png', price: 'AED 65' },
                    { name: 'Kief Burundi', img: 'WEBSITETEMPLATE_KIEF.png', price: 'AED 65' },
                    { name: 'Nur Blend', img: 'HOUSEBLEND-NURBLEND.png', price: 'AED 65' }
                  ].map(p => (
                    <div key={p.name} className="text-center p-2 rounded-lg cursor-pointer transition-all border border-transparent hover:border-[#e8e4de] hover:bg-[#fafaf8]">
                      <img src={`https://www.bycypher.com/cdn/shop/files/${p.img}`} alt={p.name} className="w-16 h-16 object-contain mx-auto mb-1.5" />
                      <div className="font-sans text-[12px] font-semibold text-[#0D0D0D] mb-0.5">{p.name}</div>
                      <div className="font-sans text-[12px] text-[#007A62] font-bold mb-1.5">{p.price}</div>
                      <button className="w-full bg-[#231712] text-white border-none rounded font-sans text-[11px] font-semibold tracking-[.04em] py-1.5 px-2.5 transition-colors hover:bg-[#3A271F]">
                        ADD TO CART
                      </button>
                    </div>
                  ))}
                </div>
                
                <div className="mt-4 pt-4 border-t border-[#f0ede8] flex gap-4">
                  <Link href="#" className="font-sans text-[13px] font-semibold text-[#007A62] hover:text-[#231712] tracking-[.04em]">View All Coffees ↗</Link>
                  <Link href="#" className="font-sans text-[13px] font-semibold text-[#007A62] hover:text-[#231712] tracking-[.04em]">Coffee Quiz — Find Your Roast ↗</Link>
                </div>
              </div>
            </div>
          </div>
          
          {[
            { label: 'ACADEMY', href: '#' },
            { label: 'SUBSCRIPTION', href: '/subscription' },
            { label: 'ABOUT US', href: '#' },
            { label: 'COFFEE QUIZ', href: '#' },
          ].map(({ label, href }) => (
            <div key={label} className="relative">
              <Link href={href} className="font-space text-[13px] font-medium tracking-[.06em] uppercase text-[#0D0D0D] px-4 py-2 rounded transition-colors hover:text-[#007A62]">
                {label}
              </Link>
            </div>
          ))}
        </nav>

        <div className="flex items-center gap-4 ml-auto">
          <Link href="/subscription" className="bg-[#231712] text-white rounded-md font-space text-[12px] font-semibold tracking-[.06em] px-5 py-2.5 transition-colors hover:bg-[#3A271F] uppercase">
            SUBSCRIBE
          </Link>
          <button className="p-1.5 text-[#0D0D0D] hover:text-[#007A62] transition-colors"><Search size={18} /></button>
          <button className="p-1.5 text-[#0D0D0D] hover:text-[#007A62] transition-colors"><User size={18} /></button>
          <button className="p-1.5 text-[#0D0D0D] hover:text-[#007A62] transition-colors"><ShoppingBag size={18} /></button>
        </div>
      </div>
    </header>
  );
}

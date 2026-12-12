import { useState } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { Link } from 'wouter';
import { useCart } from '@/context/CartContext';
import { COFFEE_PRODUCTS, formatDhs } from '@/lib/catalog';

export default function SiteHeader() {
  const { totalItems, openCart, addItem } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-white border-b border-[#e8e4de] sticky top-0 z-50 px-4 sm:px-6 md:px-12">
      <div className="max-w-[1400px] mx-auto flex items-center h-[72px] gap-4 md:gap-8">
        <Link href="/" className="shrink-0">
          <img
            src="https://www.bycypher.com/cdn/shop/files/CYP_new_Logo_2022_1_170x.png?v=1645780332"
            alt="Cypher Urban Roastery"
            className="h-[46px] sm:h-[52px] w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex flex-1 justify-center gap-1" aria-label="Primary">
          <div className="group relative">
            <a
              href="#shop-coffee"
              className="text-[13px] font-semibold tracking-[.06em] uppercase text-[#0D0D0D] px-4 py-2 rounded transition-colors hover:text-[#007A62] inline-block"
            >
              SHOP
            </a>

            {/* Mega Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 bg-white border border-[#e8e4de] border-t-[3px] border-t-[#231712] shadow-[0_20px_60px_rgba(0,0,0,0.12)] min-w-[780px] p-8 hidden group-hover:flex gap-8">
              <div className="flex flex-col gap-1 min-w-[170px] border-r border-[#f0ede8] pr-6">
                {[
                  { label: 'Best Sellers', href: '#best-sellers' },
                  { label: 'Single Origins', href: '#shop-coffee' },
                  { label: 'Blends', href: '#shop-coffee' },
                  { label: 'Teas & Matcha', href: '#tea-matcha' },
                  { label: 'Capsules & Machines', href: '#capsules-machines' },
                  { label: 'Nabtih Pantry', href: '#nabtih-world' },
                  { label: 'Cypher Merch', href: '#merch' },
                ].map(cat => (
                  <a
                    key={cat.label}
                    href={cat.href}
                    className="text-[12px] font-semibold tracking-[.06em] uppercase text-[#555] px-3 py-2 rounded transition-colors hover:bg-[#F7F4EF] hover:text-[#007A62] whitespace-nowrap"
                  >
                    {cat.label}
                  </a>
                ))}
              </div>

              <div className="flex-1">
                <div className="grid grid-cols-4 gap-3">
                  {COFFEE_PRODUCTS.slice(0, 8).map(p => (
                    <div
                      key={p.id}
                      className="text-center p-2 rounded-lg transition-all border border-transparent hover:border-[#e8e4de] hover:bg-[#fafaf8]"
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-16 h-16 object-contain mx-auto mb-1.5"
                      />
                      <div className="text-[12px] font-bold text-[#0D0D0D] mb-0.5 truncate">
                        {p.name}
                      </div>
                      <div className="text-[12px] text-[#007A62] font-bold mb-1.5 tabular-nums">
                        {formatDhs(p.basePrice250g)}
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          addItem({
                            key: `${p.id}-250g-Whole Bean-once`,
                            productId: p.id,
                            name: p.name,
                            image: p.img,
                            unitPrice: p.basePrice250g,
                            variantLabel: '250g · Whole Bean',
                            category: 'coffee',
                          })
                        }
                        className="w-full bg-[#231712] text-white border-none rounded text-[11px] font-bold tracking-[.04em] py-1.5 px-2.5 transition-colors hover:bg-[#3A271F]"
                      >
                        ADD TO CART
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-4 border-t border-[#f0ede8] flex gap-4">
                  <a
                    href="#shop-coffee"
                    className="text-[13px] font-bold text-[#007A62] hover:text-[#231712] tracking-[.04em]"
                  >
                    View All Coffees ↗
                  </a>
                  <a
                    href="#tea-matcha"
                    className="text-[13px] font-bold text-[#007A62] hover:text-[#231712] tracking-[.04em]"
                  >
                    Explore Teas &amp; Matcha ↗
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#tea-matcha"
            className="text-[13px] font-semibold tracking-[.06em] uppercase text-[#0D0D0D] px-3.5 py-2 rounded transition-colors hover:text-[#007A62]"
          >
            TEA &amp; MATCHA
          </a>
          <Link
            href="/subscription"
            className="text-[13px] font-semibold tracking-[.06em] uppercase text-[#0D0D0D] px-3.5 py-2 rounded transition-colors hover:text-[#007A62]"
          >
            SUBSCRIPTION
          </Link>
          <a
            href="#nabtih-world"
            className="text-[13px] font-semibold tracking-[.06em] uppercase text-[#0D0D0D] px-3.5 py-2 rounded transition-colors hover:text-[#007A62]"
          >
            NABTIH
          </a>
          <a
            href="#academy"
            className="text-[13px] font-semibold tracking-[.06em] uppercase text-[#0D0D0D] px-3.5 py-2 rounded transition-colors hover:text-[#007A62]"
          >
            ACADEMY
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 ml-auto">
          <Link
            href="/subscription"
            className="hidden sm:inline-block bg-[#231712] text-white rounded-md text-[12px] font-bold tracking-[.06em] px-4 md:px-5 py-2.5 transition-colors hover:bg-[#3A271F] uppercase"
          >
            SUBSCRIBE
          </Link>
          <button
            type="button"
            aria-label="Search"
            className="hidden sm:inline-flex p-1.5 text-[#0D0D0D] hover:text-[#007A62] transition-colors"
          >
            <Search size={18} />
          </button>
          <button
            type="button"
            aria-label="Account"
            className="hidden sm:inline-flex p-1.5 text-[#0D0D0D] hover:text-[#007A62] transition-colors"
          >
            <User size={18} />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${totalItems} items)`}
            data-testid="button-open-cart"
            className="relative p-2 rounded-lg text-[#0D0D0D] hover:bg-[#F7F4EF] transition-colors"
          >
            <ShoppingBag size={20} />
            {totalItems > 0 && (
              <span
                data-testid="cart-badge-count"
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#231712] text-white text-[11px] font-bold flex items-center justify-center tabular-nums"
              >
                {totalItems}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-lg text-[#0D0D0D] hover:bg-[#F7F4EF] transition-colors"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#e8e4de] py-4 flex flex-col gap-2 bg-white">
          {[
            { label: 'Best Sellers', href: '#best-sellers' },
            { label: 'Shop Coffee Beans', href: '#shop-coffee' },
            { label: 'Teas & Matcha', href: '#tea-matcha' },
            { label: 'Capsules & Machines', href: '#capsules-machines' },
            { label: 'Nabtih Heritage World', href: '#nabtih-world' },
            { label: 'Cypher Merch', href: '#merch' },
          ].map(item => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-[14px] font-bold uppercase tracking-[.05em] text-[#0D0D0D] px-2 py-2 rounded hover:bg-[#F7F4EF]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/subscription"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 bg-[#231712] text-white text-center rounded-lg text-[13px] font-bold tracking-[.06em] py-3 uppercase"
          >
            Subscribe &amp; Save
          </Link>
        </div>
      )}
    </header>
  );
}

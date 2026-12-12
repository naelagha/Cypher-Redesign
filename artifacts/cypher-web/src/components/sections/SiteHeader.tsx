import { useState } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { Link } from 'wouter';
import { useCart } from '@/context/CartContext';
import { COFFEE_PRODUCTS, formatDhs } from '@/lib/catalog';

export default function SiteHeader() {
  const { totalItems, openCart, addItem } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#FAF8F4] border-b border-[#231712]/10 sticky top-0 z-50 px-4 sm:px-6 md:px-12">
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
              className="text-[14px] font-semibold text-[#231712] px-4 py-2 transition-colors hover:text-[#007A62] inline-block"
            >
              Shop
            </a>

            {/* Mega Menu */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 bg-[#FAF8F4] border border-[#231712]/15 border-t-2 border-t-[#231712] shadow-[0_8px_24px_rgba(35,23,18,0.08)] rounded-b-[12px] min-w-[780px] p-7 hidden group-hover:flex gap-8">
              <div className="flex flex-col gap-1 min-w-[170px] border-r border-[#231712]/10 pr-6">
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
                    className="text-[13px] font-medium text-[#574E45] px-3 py-2 rounded-[6px] transition-colors hover:bg-[#EFE9DF] hover:text-[#231712] whitespace-nowrap"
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
                      className="text-center p-2.5 rounded-[8px] transition-colors border border-transparent hover:border-[#231712]/12 hover:bg-white"
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-16 h-16 object-contain mx-auto mb-1.5"
                      />
                      <div className="text-[13px] font-semibold text-[#231712] mb-0.5 truncate">
                        {p.name}
                      </div>
                      <div className="text-[12px] text-[#574E45] font-semibold mb-2 tabular-nums">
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
                        className="w-full bg-[#231712] text-white border-none rounded-[6px] text-[11.5px] font-semibold py-1.5 px-2.5 transition-colors hover:bg-[#3A271F]"
                      >
                        Add to cart
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3.5 border-t border-[#231712]/10 flex gap-5">
                  <a
                    href="#shop-coffee"
                    className="text-[13px] font-semibold text-[#231712] hover:text-[#007A62] underline underline-offset-4"
                  >
                    View all coffees
                  </a>
                  <a
                    href="#tea-matcha"
                    className="text-[13px] font-semibold text-[#231712] hover:text-[#007A62] underline underline-offset-4"
                  >
                    Explore teas &amp; matcha
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#tea-matcha"
            className="text-[14px] font-semibold text-[#231712] px-3.5 py-2 transition-colors hover:text-[#007A62]"
          >
            Tea &amp; Matcha
          </a>
          <Link
            href="/subscription"
            className="text-[14px] font-semibold text-[#231712] px-3.5 py-2 transition-colors hover:text-[#007A62]"
          >
            Subscription
          </Link>
          <a
            href="#nabtih-world"
            className="text-[14px] font-semibold text-[#231712] px-3.5 py-2 transition-colors hover:text-[#007A62]"
          >
            Nabtih
          </a>
          <a
            href="#academy"
            className="text-[14px] font-semibold text-[#231712] px-3.5 py-2 transition-colors hover:text-[#007A62]"
          >
            Academy
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
          <Link
            href="/subscription"
            className="hidden sm:inline-block bg-[#231712] text-[#FAF8F4] rounded-[8px] text-[13px] font-semibold px-4 md:px-5 py-2.5 transition-colors hover:bg-[#3A271F]"
          >
            Subscribe
          </Link>
          <button
            type="button"
            aria-label="Search"
            className="hidden sm:inline-flex p-2 rounded-[6px] text-[#231712] hover:bg-[#EFE9DF] transition-colors"
          >
            <Search size={18} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label="Account"
            className="hidden sm:inline-flex p-2 rounded-[6px] text-[#231712] hover:bg-[#EFE9DF] transition-colors"
          >
            <User size={18} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${totalItems} items)`}
            data-testid="button-open-cart"
            className="relative p-2 rounded-[8px] text-[#231712] hover:bg-[#EFE9DF] transition-colors"
          >
            <ShoppingBag size={19} strokeWidth={1.75} />
            {totalItems > 0 && (
              <span
                data-testid="cart-badge-count"
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-[4px] bg-[#007A62] text-white font-stamp text-[10.5px] font-semibold flex items-center justify-center tabular-nums"
              >
                {totalItems}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-[8px] text-[#231712] hover:bg-[#EFE9DF] transition-colors"
          >
            {mobileMenuOpen ? <X size={19} strokeWidth={1.75} /> : <Menu size={19} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#231712]/10 py-4 flex flex-col gap-1 bg-[#FAF8F4]">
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
              className="text-[15px] font-semibold text-[#231712] px-2 py-2.5 rounded-[6px] hover:bg-[#EFE9DF]"
            >
              {item.label}
            </a>
          ))}
          <Link
            href="/subscription"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 bg-[#231712] text-[#FAF8F4] text-center rounded-[8px] text-[14px] font-semibold py-3"
          >
            Subscribe &amp; save
          </Link>
        </div>
      )}
    </header>
  );
}

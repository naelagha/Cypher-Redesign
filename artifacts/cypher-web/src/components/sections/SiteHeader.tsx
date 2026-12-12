import { useState } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { Link } from 'wouter';
import { useCart } from '@/context/CartContext';
import { COFFEE_PRODUCTS, formatDhs } from '@/lib/catalog';
import { StampButton } from '@/components/StampButton';

export default function SiteHeader() {
  const { totalItems, openCart, addItem } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="bg-[#FBF5EA] border-b border-black/12 sticky top-0 z-50 px-4 sm:px-6 md:px-12">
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
              href="/#shop-coffee"
              className="text-[14px] font-semibold text-black px-4 py-2 transition-colors hover:text-[#334FB4] inline-block"
            >
              Shop
            </a>

            {/* Mega Menu — flat paper with hairline border */}
            <div className="absolute top-full left-1/2 -translate-x-1/2 bg-[#FBF5EA] border border-black/18 border-t-2 border-t-black rounded-b-[12px] min-w-[780px] p-7 hidden group-hover:flex gap-8">
              <div className="flex flex-col gap-1 min-w-[170px] border-r border-black/10 pr-6">
                {[
                  { label: 'Best Sellers', href: '/#best-sellers' },
                  { label: 'Single Origins', href: '/#shop-coffee' },
                  { label: 'Blends', href: '/#shop-coffee' },
                  { label: 'Teas & Matcha', href: '/#tea-matcha' },
                  { label: 'Capsules & Machines', href: '/#capsules-machines' },
                  { label: 'Nabtih Pantry', href: '/#nabtih-world' },
                  { label: 'Cypher Merch', href: '/#merch' },
                ].map(cat => (
                  <a
                    key={cat.label}
                    href={cat.href}
                    className="text-[13px] font-semibold text-[#45494B] px-3 py-2 rounded-[3px] transition-colors hover:bg-[#F4EBDB] hover:text-black whitespace-nowrap"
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
                      className="text-center p-2.5 rounded-[3px] transition-colors border border-transparent hover:border-black/15 hover:bg-white"
                    >
                      <img
                        src={p.img}
                        alt={p.name}
                        className="w-16 h-16 object-contain mx-auto mb-1.5"
                      />
                      <div className="text-[13px] font-semibold text-black mb-0.5 truncate">
                        {p.name}
                      </div>
                      <div className="text-[12px] text-[#45494B] font-semibold mb-2 tabular-nums">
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
                        className="w-full bg-black text-[#F4EBDB] border-2 border-black rounded-[3px] font-stamp text-[11px] uppercase tracking-[.03em] py-1.5 px-2.5 transition-transform duration-100 hover:-translate-y-[1px] active:translate-x-[1px] active:translate-y-[1px]"
                      >
                        Add to cart
                      </button>
                    </div>
                  ))}
                </div>

                <div className="mt-4 pt-3.5 border-t border-black/10 flex gap-5">
                  <a
                    href="/#shop-coffee"
                    className="text-[13px] font-semibold text-black hover:text-[#334FB4] underline underline-offset-4"
                  >
                    View all coffees
                  </a>
                  <a
                    href="/#tea-matcha"
                    className="text-[13px] font-semibold text-black hover:text-[#334FB4] underline underline-offset-4"
                  >
                    Explore teas &amp; matcha
                  </a>
                </div>
              </div>
            </div>
          </div>

          <a
            href="/#tea-matcha"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#334FB4]"
          >
            Tea &amp; Matcha
          </a>
          <Link
            href="/subscription"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#334FB4]"
          >
            The Cypher Club
          </Link>
          <Link
            href="/quiz"
            data-testid="link-nav-coffee-quiz"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#334FB4]"
          >
            Coffee Quiz
          </Link>
          <a
            href="/#nabtih-world"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#334FB4]"
          >
            Nabtih
          </a>
          <a
            href="/#academy"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#334FB4]"
          >
            Academy
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
          <StampButton href="/subscription" tone="ink" size="sm" className="hidden sm:inline-flex">
            Join The Club
          </StampButton>
          <button
            type="button"
            aria-label="Search"
            className="hidden sm:inline-flex p-2 rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
          >
            <Search size={18} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            aria-label="Account"
            className="hidden sm:inline-flex p-2 rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
          >
            <User size={18} strokeWidth={1.75} />
          </button>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${totalItems} items)`}
            data-testid="button-open-cart"
            className="relative p-2 rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
          >
            <ShoppingBag size={19} strokeWidth={1.75} />
            {totalItems > 0 && (
              <span
                data-testid="cart-badge-count"
                className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-[3px] bg-[#00B18F] border-2 border-black text-black font-stamp text-[10.5px] font-bold flex items-center justify-center tabular-nums"
              >
                {totalItems}
              </span>
            )}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(o => !o)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
          >
            {mobileMenuOpen ? <X size={19} strokeWidth={1.75} /> : <Menu size={19} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-black/12 py-4 flex flex-col gap-1 bg-[#FBF5EA]">
          {[
            { label: 'Best Sellers', href: '/#best-sellers', isRoute: false },
            { label: 'Shop Coffee Beans', href: '/#shop-coffee', isRoute: false },
            { label: 'Teas & Matcha', href: '/#tea-matcha', isRoute: false },
            { label: 'Capsules & Machines', href: '/#capsules-machines', isRoute: false },
            { label: 'The Cypher Club', href: '/subscription', isRoute: true },
            { label: 'Coffee Quiz', href: '/quiz', isRoute: true },
            { label: 'Nabtih Heritage World', href: '/#nabtih-world', isRoute: false },
            { label: 'Cypher Merch', href: '/#merch', isRoute: false },
          ].map(item =>
            item.isRoute ? (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-black px-2 py-2.5 rounded-[3px] hover:bg-[#F4EBDB]"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-[15px] font-semibold text-black px-2 py-2.5 rounded-[3px] hover:bg-[#F4EBDB]"
              >
                {item.label}
              </a>
            )
          )}
          <StampButton href="/subscription" onClick={() => setMobileMenuOpen(false)} tone="ink" block className="mt-2">
            Join The Cypher Club
          </StampButton>
        </div>
      )}
    </header>
  );
}

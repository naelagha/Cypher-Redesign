import { useState } from 'react';
import { Search, User, ShoppingBag, Menu, X } from 'lucide-react';
import { Link } from 'wouter';
import { useCart } from '@/context/CartContext';
import { COFFEE_PRODUCTS, formatDhs } from '@/lib/catalog';
import { StampButton } from '@/components/StampButton';
import { cdnImg } from '@/lib/img';
import SearchOverlay from '@/components/SearchOverlay';

export default function SiteHeader() {
  const { totalItems, openCart, addItem } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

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
              className="text-[14px] font-semibold text-black px-4 py-2 transition-colors hover:text-[#0A8A6F] inline-block"
            >
              Shop
            </a>

            {/* Mega Menu — one taxonomy, three literal columns + featured strip */}
            <div className="absolute top-full left-0 bg-[#FBF5EA] border border-black/18 border-t-2 border-t-black rounded-b-[12px] min-w-[820px] p-7 hidden group-hover:flex gap-8">
              <div className="flex gap-7 border-r border-black/10 pr-7">
                {[
                  {
                    heading: 'Coffee',
                    links: [
                      { label: 'Best Sellers', href: '/#best-sellers' },
                      { label: 'Single Origins', href: '/#coffee-single' },
                      { label: 'Blends', href: '/#coffee-blend' },
                      { label: 'Award-winning (Nobility)', href: '/nobility', route: true },
                      { label: 'Panama Geisha Reserve', href: '/geisha', route: true },
                    ],
                  },
                  {
                    heading: 'More to drink',
                    links: [
                      { label: 'Tea & Matcha', href: '/#tea-matcha' },
                      { label: 'Capsules', href: '/capsules', route: true },
                      { label: 'Drip Boxes', href: '/#capsules-drip' },
                      { label: 'Cold Brew & Decaf', href: '/#pantry-gear' },
                    ],
                  },
                  {
                    heading: 'Gear & gifts',
                    links: [
                      { label: 'Brew Gear (machines & gear)', href: '/brew-gear', route: true },
                      { label: 'Grinders & Kettles', href: '/#pantry-gear' },
                      { label: 'Cypher Merch', href: '/#merch' },
                    ],
                  },
                ].map(col => (
                  <div key={col.heading} className="flex flex-col gap-1 min-w-[148px]">
                    <span className="font-stamp text-[10.5px] uppercase tracking-[.08em] text-[#5f615f] px-3 mb-1">
                      {col.heading}
                    </span>
                    {col.links.map(cat => (
                      ('route' in cat && cat.route) ? (
                        <Link
                          key={cat.label}
                          href={cat.href}
                          className="text-[13px] font-semibold text-[#45494B] px-3 py-1.5 rounded-[3px] transition-colors hover:bg-[#F4EBDB] hover:text-black whitespace-nowrap"
                        >
                          {cat.label}
                        </Link>
                      ) : (
                        <a
                          key={cat.label}
                          href={cat.href}
                          className="text-[13px] font-semibold text-[#45494B] px-3 py-1.5 rounded-[3px] transition-colors hover:bg-[#F4EBDB] hover:text-black whitespace-nowrap"
                        >
                          {cat.label}
                        </a>
                      )
                    ))}
                  </div>
                ))}
              </div>

              <div className="w-[300px]">
                <span className="font-stamp text-[10.5px] uppercase tracking-[.08em] text-[#5f615f] mb-2.5 block">
                  Best sellers
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {COFFEE_PRODUCTS.slice(0, 4).map(p => (
                    <div
                      key={p.id}
                      className="text-center p-2.5 rounded-[3px] transition-colors border border-transparent hover:border-black/15 hover:bg-white"
                    >
                      <img
                        src={cdnImg(p.img, 160)}
                        width={64}
                        height={64}
                        alt={p.name}
                        className="w-16 h-16 object-contain mx-auto mb-1.5"
                        loading="lazy"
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
                    className="text-[13px] font-semibold text-black hover:text-[#0A8A6F] underline underline-offset-4"
                  >
                    View all coffees
                  </a>
                  <Link
                    href="/subscription"
                    className="text-[13px] font-semibold text-black hover:text-[#0A8A6F] underline underline-offset-4"
                  >
                    Join the Club
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <Link
            href="/subscription"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#0A8A6F]"
          >
            The Cypher Club
          </Link>
          <Link
            href="/quiz"
            data-testid="link-nav-coffee-quiz"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#0A8A6F]"
          >
            Coffee Quiz
          </Link>
          <a
            href="/#academy"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#0A8A6F]"
          >
            Academy
          </a>
          <a
            href="/#nabtih-world"
            className="text-[14px] font-semibold text-black px-3.5 py-2 transition-colors hover:text-[#0A8A6F]"
          >
            Nabtih
          </a>
        </nav>

        <div className="flex items-center gap-2 sm:gap-2.5 ml-auto">
          <StampButton href="/subscription" tone="ink" size="sm" className="hidden sm:inline-flex">
            Join The Club
          </StampButton>
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Search"
            data-testid="button-search"
            className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
          >
            <Search size={18} strokeWidth={1.75} />
          </button>
          <a
            href="https://www.bycypher.com/account"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Account (opens the Cypher store)"
            data-testid="link-account"
            className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
          >
            <User size={18} strokeWidth={1.75} />
          </a>
          <button
            type="button"
            onClick={openCart}
            aria-label={`Open cart (${totalItems} items)`}
            data-testid="button-open-cart"
            className="relative inline-flex h-11 w-11 items-center justify-center rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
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
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-[3px] border-2 border-transparent text-black hover:border-black hover:bg-[#F4EBDB] active:translate-x-[1px] active:translate-y-[1px] transition-transform duration-100"
          >
            {mobileMenuOpen ? <X size={19} strokeWidth={1.75} /> : <Menu size={19} strokeWidth={1.75} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-black/12 py-4 flex flex-col gap-1 bg-[#FBF5EA]">
          {[
            { label: 'Shop Coffee Beans', href: '/#shop-coffee', isRoute: false },
            { label: 'Single Origins', href: '/#coffee-single', isRoute: false },
            { label: 'Blends', href: '/#coffee-blend', isRoute: false },
            { label: 'Award-winning (Nobility)', href: '/nobility', isRoute: true },
            { label: 'Panama Geisha Reserve', href: '/geisha', isRoute: true },
            { label: 'Tea & Matcha', href: '/#tea-matcha', isRoute: false },
            { label: 'Capsules', href: '/capsules', isRoute: true },
            { label: 'Brew Gear (machines & gear)', href: '/brew-gear', isRoute: true },
            { label: 'Cypher Merch', href: '/#merch', isRoute: false },
            { label: 'The Cypher Club', href: '/subscription', isRoute: true },
            { label: 'Coffee Quiz', href: '/quiz', isRoute: true },
            { label: 'Academy', href: '/#academy', isRoute: false },
            { label: 'Nabtih', href: '/#nabtih-world', isRoute: false },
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
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </header>
  );
}

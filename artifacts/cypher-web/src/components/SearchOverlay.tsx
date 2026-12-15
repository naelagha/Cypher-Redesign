import { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'wouter';
import { Search, X } from 'lucide-react';
import {
  COFFEE_PRODUCTS,
  TEA_MATCHA_PRODUCTS,
  CAPSULES_MACHINES_PRODUCTS,
  MERCH_PRODUCTS,
  NABTIH_PRODUCTS,
  PANTRY_GEAR_PRODUCTS,
  GIFT_PRODUCTS,
  formatDhs,
} from '@/lib/catalog';
import { cdnImg } from '@/lib/img';

interface SearchItem {
  id: string;
  name: string;
  img: string;
  price: number;
  group: string;   // human label for the result row
  href: string;    // where clicking goes
  haystack: string; // lowercased searchable text
}

const SECTION_HREF: Record<string, string> = {
  tea: '/#tea-matcha',
  'capsules-machines': '/capsules',
  merch: '/#merch',
  nabtih: '/#nabtih-world',
  'pantry-gear': '/brew-gear',
  gift: '/#gifts',
};

const GROUP_LABEL: Record<string, string> = {
  tea: 'Tea & Matcha',
  'capsules-machines': 'Capsules & Machines',
  merch: 'Merch',
  nabtih: 'Nabtih',
  'pantry-gear': 'Brew Gear',
  gift: 'Gifts',
};

// Build the search index once.
function buildIndex(): SearchItem[] {
  const items: SearchItem[] = [];
  for (const c of COFFEE_PRODUCTS) {
    items.push({
      id: c.id,
      name: c.name,
      img: c.img,
      price: c.basePrice250g,
      group: 'Coffee',
      href: `/coffee/${c.id.replace(/^coffee-/, '')}`,
      haystack: [c.name, c.origin, c.process, ...(c.notes || []), ...(c.tags || [])]
        .join(' ')
        .toLowerCase(),
    });
  }
  const simple = [
    ...TEA_MATCHA_PRODUCTS,
    ...CAPSULES_MACHINES_PRODUCTS,
    ...MERCH_PRODUCTS,
    ...NABTIH_PRODUCTS,
    ...PANTRY_GEAR_PRODUCTS,
    ...GIFT_PRODUCTS,
  ];
  for (const s of simple) {
    const cat = (s as any).category || 'gift';
    items.push({
      id: s.id,
      name: s.name,
      img: s.img,
      price: s.price,
      group: GROUP_LABEL[cat] || 'Shop',
      href: SECTION_HREF[cat] || '/#shop-coffee',
      haystack: [s.name, s.subCategory, ...(s.notes || [])].join(' ').toLowerCase(),
    });
  }
  return items;
}

export default function SearchOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const index = useMemo(buildIndex, []);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 30);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(t);
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/);
    return index
      .filter(it => terms.every(t => it.haystack.includes(t)))
      .slice(0, 10);
  }, [query, index]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search products"
    >
      <div
        className="mx-auto mt-0 max-w-[720px] bg-[#FBF5EA] border-b-2 border-black px-4 sm:px-6 pt-5 pb-6 shadow-[0_12px_30px_rgba(0,0,0,0.35)]"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-2 border-black rounded-[3px] bg-white px-3 h-12">
          <Search size={18} strokeWidth={2} className="shrink-0 text-black" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search coffee, tea, gear…"
            aria-label="Search products"
            className="flex-1 bg-transparent font-sans text-[15px] text-black placeholder:text-[#5f615f] outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] text-black hover:bg-[#F4EBDB]"
          >
            <X size={18} strokeWidth={2} />
          </button>
        </div>

        {query.trim() && (
          <div className="mt-4 max-h-[60vh] overflow-y-auto" role="listbox" aria-label="Search results">
            {results.length === 0 ? (
              <p className="px-1 py-6 text-center text-[14px] text-[#45494B]">
                No matches for “{query.trim()}”. Try a coffee name, origin or flavour.
              </p>
            ) : (
              <ul className="flex flex-col gap-1">
                {results.map(r => (
                  <li key={r.id}>
                    <Link
                      href={r.href}
                      onClick={onClose}
                      className="flex w-full items-center gap-3 rounded-[3px] border-2 border-transparent px-2 py-2 text-left hover:border-black hover:bg-white focus-visible:outline-none focus-visible:border-black"
                    >
                      <img
                        src={r.img.startsWith('/') ? r.img : cdnImg(r.img, 96)}
                        alt=""
                        className="h-11 w-11 shrink-0 rounded-[2px] object-contain bg-[#F4EBDB]"
                        loading="lazy"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-[15px] uppercase leading-tight text-black">
                          {r.name}
                        </span>
                        <span className="block font-stamp text-[11px] uppercase tracking-[0.05em] text-[#5f615f]">
                          {r.group}
                        </span>
                      </span>
                      <span className="shrink-0 font-stamp text-[13px] tabular-nums text-black">
                        {formatDhs(r.price)}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

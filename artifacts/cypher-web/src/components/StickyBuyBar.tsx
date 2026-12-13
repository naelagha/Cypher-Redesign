import { useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { StampButton } from '@/components/StampButton';
import { formatDhs } from '@/lib/catalog';

/**
 * Persistent bottom buy-bar for mobile PDPs. The main add-to-cart scrolls out of
 * view on a long product page; this keeps price + action a thumb-tap away.
 * Shown only below `lg`, and only after the user scrolls past the hero.
 */
export default function StickyBuyBar({
  name,
  price,
  priceNote,
  onAdd,
  added = false,
  ctaLabel = 'Add to cart',
}: {
  name: string;
  price: number;
  priceNote?: string;
  onAdd: () => void;
  added?: boolean;
  ctaLabel?: string;
}) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 520);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-[70] lg:hidden transition-transform duration-200 ${
        show ? 'translate-y-0' : 'translate-y-full'
      }`}
      data-testid="sticky-buy-bar"
      aria-hidden={!show}
    >
      <div className="flex items-center gap-3 border-t-2 border-black bg-[#FBF5EA] px-4 py-3 shadow-[0_-4px_14px_rgba(0,0,0,0.12)]">
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[13px] uppercase leading-none">{name}</p>
          <p className="mt-1 font-bold tabular-nums leading-none">
            {formatDhs(price)}
            {priceNote && <span className="ml-1.5 text-[11px] font-medium text-[#45494B]">{priceNote}</span>}
          </p>
        </div>
        <StampButton as="button" onClick={onAdd} tone="ink" size="md" className="shrink-0 min-h-[46px]" data-testid="sticky-buy-cta">
          {added ? <><Check size={16} /> Added</> : ctaLabel}
        </StampButton>
      </div>
    </div>
  );
}

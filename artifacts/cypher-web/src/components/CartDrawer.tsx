import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatDhs, FREE_SHIPPING_THRESHOLD } from '@/lib/catalog';
import { StampTag } from '@/components/RoasterStamp';
import { StampButton } from '@/components/StampButton';
import BnplNote from '@/components/BnplNote';
import type { CartItem } from '@/context/CartContext';
import { resolveShopifyVariant } from '@/lib/shopifyVariants';
import { track, withUtm } from '@/lib/analytics';

// Seamless handoff to the existing Cypher Shopify store: compose a Shopify cart
// permalink from the bag's line items so the whole cart carries over to checkout
// (no visual break, no re-adding). This is the single checkout integration point.
const SHOPIFY_BASE = 'https://www.bycypher.com';
function buildCheckoutUrl(items: CartItem[]): string {
  const lines: string[] = [];
  for (const item of items) {
    const variantId = resolveShopifyVariant(item.productId, item.variantLabel);
    if (variantId) lines.push(`${variantId}:${item.quantity}`);
  }
  // Every resolvable item rides along; if none resolve (e.g. items not yet mapped
  // to the live store), fall back to the store cart so the user still lands safely.
  const base = lines.length
    ? `${SHOPIFY_BASE}/cart/${lines.join(',')}?storefront=true`
    : `${SHOPIFY_BASE}/cart`;
  return withUtm(base, 'cart');
}

export default function CartDrawer() {
  const {
    items,
    isOpen,
    closeCart,
    updateQuantity,
    removeItem,
    subtotal,
    totalItems,
    amountToFreeShipping,
    freeShippingProgress,
  } = useCart();
  const [checkoutNotice, setCheckoutNotice] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setCheckoutNotice(false);
      return;
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  const unlockedFreeShipping = amountToFreeShipping <= 0 && subtotal > 0;

  return (
    <div
      className="fixed inset-0 z-[100] flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping cart"
      data-testid="cart-drawer"
    >
      <div
        className="fixed inset-0 bg-black/45 transition-opacity"
        onClick={closeCart}
      />

      <div className="relative z-10 w-full max-w-[440px] bg-[#FBF5EA] border-l border-black/15 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-black/12">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} strokeWidth={1.75} className="text-black" />
            <h2 className="font-display text-[18px] text-black uppercase">
              Your cart ({totalItems})
            </h2>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="p-2 rounded-[3px] text-[#45494B] hover:text-black hover:bg-[#F4EBDB] transition-colors"
            data-testid="button-close-cart"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {/* Free-shipping progress bar */}
        <div className="px-6 py-3.5 bg-[#F4EBDB] border-b border-black/12">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-black mb-2">
            {unlockedFreeShipping ? (
              <>
                <CheckCircle2 size={16} strokeWidth={1.75} className="text-[#334FB4] shrink-0" />
                <span>You&apos;ve unlocked free shipping</span>
              </>
            ) : (
              <>
                <Truck size={16} strokeWidth={1.75} className="text-black shrink-0" />
                <span>
                  You&apos;re <strong className="text-[#334FB4]">{formatDhs(amountToFreeShipping)}</strong> away from free shipping
                </span>
              </>
            )}
          </div>
          <div className="h-1.5 w-full bg-black/12 rounded-[2px] overflow-hidden">
            <div
              className="h-full bg-[#00B18F] rounded-[2px] transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
              data-testid="free-shipping-progress"
            />
          </div>
          <p className="text-[12px] text-[#45494B] mt-1.5">
            Free UAE delivery over {formatDhs(FREE_SHIPPING_THRESHOLD)} · Worldwide shipping available
          </p>
        </div>

        {/* Line items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-[4px] bg-[#F4EBDB] border border-black/10 flex items-center justify-center mb-4">
                <ShoppingBag size={20} strokeWidth={1.75} className="text-[#45494B]" />
              </div>
              <p className="font-display text-[17px] text-black uppercase mb-1">Your cart is empty</p>
              <p className="text-[14px] text-[#45494B] mb-6 max-w-[260px]">
                Add freshly roasted specialty beans, teas, capsules, or Nabtih pantry goods to get started.
              </p>
              <StampButton as="button" onClick={closeCart} tone="ink" size="md">
                Explore best sellers
              </StampButton>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-black/10">
              {items.map(item => (
                <div
                  key={item.key}
                  className="py-4 flex gap-4"
                  data-testid={`cart-item-${item.productId}`}
                >
                  <div className="w-[72px] h-[72px] rounded-[4px] bg-[#F4EBDB] border border-black/10 p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[15px] text-black uppercase leading-snug truncate">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#868785] hover:text-black p-1 transition-colors shrink-0"
                        data-testid={`button-remove-${item.productId}`}
                      >
                        <Trash2 size={15} strokeWidth={1.75} />
                      </button>
                    </div>
                    {item.variantLabel && (
                      <p className="font-stamp text-[11px] text-[#45494B] mt-0.5">{item.variantLabel}</p>
                    )}
                    {item.isSubscription && (
                      <div className="mt-1.5">
                        <StampTag tone="green">Subscribe &amp; Save 10%</StampTag>
                      </div>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border-2 border-black rounded-[3px] overflow-hidden bg-[#FBF5EA]">
                        <button
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-black hover:bg-[#F4EBDB] transition-colors"
                          data-testid={`button-dec-${item.productId}`}
                        >
                          <Minus size={13} strokeWidth={1.75} />
                        </button>
                        <span
                          className="px-3 py-1 text-[13px] font-semibold text-black tabular-nums"
                          data-testid={`qty-${item.productId}`}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-black hover:bg-[#F4EBDB] transition-colors"
                          data-testid={`button-inc-${item.productId}`}
                        >
                          <Plus size={13} strokeWidth={1.75} />
                        </button>
                      </div>
                      <span className="text-[15px] font-bold text-black tabular-nums">
                        {formatDhs(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-black/10 px-6 py-5 bg-[#FBF5EA]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[14px] font-medium text-[#45494B]">Subtotal</span>
              <span
                className="text-[20px] font-bold text-black tabular-nums"
                data-testid="cart-subtotal"
              >
                {formatDhs(subtotal)}
              </span>
            </div>
            <p className="text-[12px] text-[#868785] mb-2">
              {unlockedFreeShipping
                ? 'Shipping: Free'
                : 'Shipping & taxes calculated at checkout.'}
            </p>

            {subtotal >= 200 && <BnplNote amount={subtotal} className="mb-3" />}

            {checkoutNotice && (
              <div className="mb-3 p-3 rounded-[4px] bg-[#F4EBDB] border border-black/15 text-[13px] text-black">
                Taking you to the secure Cypher checkout — your bag carries over automatically.
              </div>
            )}

            <StampButton
              as="button"
              onClick={() => { track('begin_checkout', { value: subtotal, items: totalItems }); setCheckoutNotice(true); window.setTimeout(() => window.open(buildCheckoutUrl(items), '_blank', 'noopener'), 150); }}
              tone="ink"
              size="lg"
              block
              data-testid="button-checkout"
            >
              Checkout · {formatDhs(subtotal)}
            </StampButton>

            <div className="mt-3.5 flex items-center justify-center gap-3 text-[12px] text-[#45494B] flex-wrap">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} strokeWidth={1.75} className="text-black" />
                Freshly roasted to order
              </span>
              <span>·</span>
              <span>Roasted in Dubai · Shipped worldwide</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

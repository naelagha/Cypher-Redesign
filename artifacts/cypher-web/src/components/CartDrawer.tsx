import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatDhs, FREE_SHIPPING_THRESHOLD } from '@/lib/catalog';
import { StampTag } from '@/components/RoasterStamp';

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
        className="fixed inset-0 bg-[#141210]/45 transition-opacity"
        onClick={closeCart}
      />

      <div className="relative z-10 w-full max-w-[440px] bg-[#FAF8F4] border-l border-[#231712]/12 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#231712]/10">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={18} strokeWidth={1.75} className="text-[#231712]" />
            <h2 className="font-display text-[19px] font-bold text-[#231712]">
              Your cart ({totalItems})
            </h2>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="p-2 rounded-[8px] text-[#574E45] hover:text-[#231712] hover:bg-[#EFE9DF] transition-colors"
            data-testid="button-close-cart"
          >
            <X size={18} strokeWidth={1.75} />
          </button>
        </div>

        {/* Free-shipping progress bar */}
        <div className="px-6 py-3.5 bg-[#EFE9DF] border-b border-[#231712]/10">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#231712] mb-2">
            {unlockedFreeShipping ? (
              <>
                <CheckCircle2 size={16} strokeWidth={1.75} className="text-[#007A62] shrink-0" />
                <span>You&apos;ve unlocked free shipping</span>
              </>
            ) : (
              <>
                <Truck size={16} strokeWidth={1.75} className="text-[#231712] shrink-0" />
                <span>
                  You&apos;re <strong className="text-[#007A62]">{formatDhs(amountToFreeShipping)}</strong> away from free shipping
                </span>
              </>
            )}
          </div>
          <div className="h-1.5 w-full bg-[#231712]/12 rounded-[2px] overflow-hidden">
            <div
              className="h-full bg-[#007A62] rounded-[2px] transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
              data-testid="free-shipping-progress"
            />
          </div>
          <p className="text-[12px] text-[#574E45] mt-1.5">
            Free UAE delivery over {formatDhs(FREE_SHIPPING_THRESHOLD)} · Worldwide shipping available
          </p>
        </div>

        {/* Line items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-12 h-12 rounded-[8px] bg-[#EFE9DF] border border-[#231712]/10 flex items-center justify-center mb-4">
                <ShoppingBag size={20} strokeWidth={1.75} className="text-[#574E45]" />
              </div>
              <p className="font-display text-[17px] font-bold text-[#231712] mb-1">Your cart is empty</p>
              <p className="text-[14px] text-[#574E45] mb-6 max-w-[260px]">
                Add freshly roasted specialty beans, teas, capsules, or Nabtih pantry goods to get started.
              </p>
              <button
                onClick={closeCart}
                className="bg-[#231712] text-white text-[13px] font-semibold px-6 py-3 rounded-[8px] hover:bg-[#3A271F] transition-colors"
              >
                Explore best sellers
              </button>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#231712]/10">
              {items.map(item => (
                <div
                  key={item.key}
                  className="py-4 flex gap-4"
                  data-testid={`cart-item-${item.productId}`}
                >
                  <div className="w-[72px] h-[72px] rounded-[8px] bg-[#EFE9DF] border border-[#231712]/10 p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-[15px] font-bold text-[#231712] leading-snug truncate">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#6B645C] hover:text-[#231712] p-1 transition-colors shrink-0"
                        data-testid={`button-remove-${item.productId}`}
                      >
                        <Trash2 size={15} strokeWidth={1.75} />
                      </button>
                    </div>
                    {item.variantLabel && (
                      <p className="font-stamp text-[11px] text-[#574E45] mt-0.5">{item.variantLabel}</p>
                    )}
                    {item.isSubscription && (
                      <div className="mt-1.5">
                        <StampTag tone="accent">Subscribe &amp; Save 10%</StampTag>
                      </div>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#231712]/20 rounded-[6px] overflow-hidden bg-white">
                        <button
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-[#231712] hover:bg-[#EFE9DF] transition-colors"
                          data-testid={`button-dec-${item.productId}`}
                        >
                          <Minus size={13} strokeWidth={1.75} />
                        </button>
                        <span
                          className="px-3 py-1 text-[13px] font-semibold text-[#231712] tabular-nums"
                          data-testid={`qty-${item.productId}`}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-[#231712] hover:bg-[#EFE9DF] transition-colors"
                          data-testid={`button-inc-${item.productId}`}
                        >
                          <Plus size={13} strokeWidth={1.75} />
                        </button>
                      </div>
                      <span className="text-[15px] font-bold text-[#231712] tabular-nums">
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
          <div className="border-t border-[#231712]/10 px-6 py-5 bg-[#FAF8F4]">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[14px] font-medium text-[#574E45]">Subtotal</span>
              <span
                className="text-[20px] font-bold text-[#231712] tabular-nums"
                data-testid="cart-subtotal"
              >
                {formatDhs(subtotal)}
              </span>
            </div>
            <p className="text-[12px] text-[#6B645C] mb-4">
              {unlockedFreeShipping
                ? 'Shipping: Free'
                : 'Shipping & taxes calculated at checkout.'}
            </p>

            {checkoutNotice && (
              <div className="mb-3 p-3 rounded-[8px] bg-[#EFE9DF] border border-[#231712]/15 text-[13px] text-[#231712]">
                Ready for checkout. Redirecting to Cypher checkout is available once connected to Shopify Storefront.
              </div>
            )}

            <button
              onClick={() => setCheckoutNotice(true)}
              className="w-full bg-[#231712] hover:bg-[#3A271F] text-white text-[14px] font-semibold py-3.5 rounded-[8px] transition-colors"
              data-testid="button-checkout"
            >
              Checkout · {formatDhs(subtotal)}
            </button>

            <div className="mt-3.5 flex items-center justify-center gap-3 text-[12px] text-[#574E45] flex-wrap">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={14} strokeWidth={1.75} className="text-[#231712]" />
                Freshly roasted to order
              </span>
              <span>·</span>
              <span>4.8/5 (3,200+ reviews)</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

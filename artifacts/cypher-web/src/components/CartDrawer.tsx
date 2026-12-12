import { useEffect, useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, Truck, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { formatDhs, FREE_SHIPPING_THRESHOLD } from '@/lib/catalog';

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
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 backdrop-blur-[2px] transition-opacity"
        onClick={closeCart}
      />

      {/* Slide-in panel */}
      <div className="relative z-10 w-full max-w-[440px] bg-white h-full flex flex-col shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#e8e4de]">
          <div className="flex items-center gap-2.5">
            <ShoppingBag size={20} className="text-[#231712]" />
            <h2 className="text-[18px] font-bold text-[#0D0D0D]">
              Your Cart ({totalItems})
            </h2>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="p-2 rounded-lg text-[#555] hover:text-[#0D0D0D] hover:bg-[#F7F4EF] transition-colors"
            data-testid="button-close-cart"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free-shipping progress bar */}
        <div className="px-6 py-3.5 bg-[#F7F4EF] border-b border-[#e8e4de]">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#0D0D0D] mb-2">
            {unlockedFreeShipping ? (
              <>
                <CheckCircle2 size={16} className="text-[#007A62] shrink-0" />
                <span>You&apos;ve unlocked FREE shipping!</span>
              </>
            ) : (
              <>
                <Truck size={16} className="text-[#231712] shrink-0" />
                <span>
                  You&apos;re <strong className="text-[#007A62]">{formatDhs(amountToFreeShipping)}</strong> away from free shipping
                </span>
              </>
            )}
          </div>
          <div className="h-2 w-full bg-[#e2ddd5] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#00B18F] rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
              data-testid="free-shipping-progress"
            />
          </div>
          <p className="text-[12px] text-[#6B6B6B] mt-1.5">
            Free UAE delivery on orders over {formatDhs(FREE_SHIPPING_THRESHOLD)} · Worldwide shipping available
          </p>
        </div>

        {/* Line items */}
        <div className="flex-1 overflow-y-auto px-6 py-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#F7F4EF] flex items-center justify-center mb-4">
                <ShoppingBag size={24} className="text-[#6B6B6B]" />
              </div>
              <p className="text-[16px] font-bold text-[#0D0D0D] mb-1">Your cart is empty</p>
              <p className="text-[14px] text-[#6B6B6B] mb-6 max-w-[260px]">
                Add freshly roasted specialty beans, teas, capsules, or Nabtih pantry goods to get started.
              </p>
              <button
                onClick={closeCart}
                className="bg-[#231712] text-white text-[13px] font-bold tracking-[.06em] uppercase px-6 py-3 rounded-lg hover:bg-[#3A271F] transition-colors"
              >
                Explore Best Sellers
              </button>
            </div>
          ) : (
            <div className="flex flex-col divide-y divide-[#f0ede8]">
              {items.map(item => (
                <div
                  key={item.key}
                  className="py-4 flex gap-4"
                  data-testid={`cart-item-${item.productId}`}
                >
                  <div className="w-[72px] h-[72px] rounded-lg bg-[#F7F4EF] border border-[#e8e4de] p-1.5 shrink-0 flex items-center justify-center overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[15px] font-bold text-[#0D0D0D] leading-snug truncate">
                        {item.name}
                      </h3>
                      <button
                        onClick={() => removeItem(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="text-[#6B6B6B] hover:text-[#231712] p-1 transition-colors shrink-0"
                        data-testid={`button-remove-${item.productId}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                    {item.variantLabel && (
                      <p className="text-[12px] text-[#6B6B6B] mt-0.5">{item.variantLabel}</p>
                    )}
                    {item.isSubscription && (
                      <span className="inline-block mt-1 text-[11px] font-bold uppercase tracking-[.05em] bg-[#00B18F] text-[#0D0D0D] px-2 py-0.5 rounded-full">
                        Subscribe &amp; Save 10%
                      </span>
                    )}
                    <div className="flex items-center justify-between mt-3">
                      <div className="inline-flex items-center border border-[#d8d3cb] rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 text-[#0D0D0D] hover:bg-[#F7F4EF] transition-colors"
                          data-testid={`button-dec-${item.productId}`}
                        >
                          <Minus size={13} />
                        </button>
                        <span
                          className="px-3 py-1 text-[13px] font-bold text-[#0D0D0D] tabular-nums"
                          data-testid={`qty-${item.productId}`}
                        >
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.key, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 text-[#0D0D0D] hover:bg-[#F7F4EF] transition-colors"
                          data-testid={`button-inc-${item.productId}`}
                        >
                          <Plus size={13} />
                        </button>
                      </div>
                      <span className="text-[15px] font-bold text-[#0D0D0D] tabular-nums">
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
          <div className="border-t border-[#e8e4de] px-6 py-5 bg-white">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[14px] font-semibold text-[#555]">Subtotal</span>
              <span
                className="text-[20px] font-extrabold text-[#0D0D0D] tabular-nums"
                data-testid="cart-subtotal"
              >
                {formatDhs(subtotal)}
              </span>
            </div>
            <p className="text-[12px] text-[#6B6B6B] mb-4">
              {unlockedFreeShipping
                ? 'Shipping: FREE'
                : 'Shipping & taxes calculated at checkout.'}
            </p>

            {checkoutNotice && (
              <div className="mb-3 p-3 rounded-lg bg-[#F7F4EF] border border-[#007A62]/30 text-[13px] text-[#0D0D0D]">
                Ready for checkout! Redirecting to Cypher checkout is available once connected to Shopify Storefront.
              </div>
            )}

            <button
              onClick={() => setCheckoutNotice(true)}
              className="w-full bg-[#231712] hover:bg-[#3A271F] text-white text-[14px] font-bold tracking-[.06em] uppercase py-3.5 rounded-lg transition-colors"
              data-testid="button-checkout"
            >
              Checkout · {formatDhs(subtotal)}
            </button>

            <div className="mt-3.5 flex items-center justify-center gap-4 text-[12px] text-[#555] flex-wrap">
              <span className="inline-flex items-center gap-1">
                <ShieldCheck size={14} className="text-[#007A62]" />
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

import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { FREE_SHIPPING_THRESHOLD } from '@/lib/catalog';
import { track } from '@/lib/analytics';

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  image: string;
  unitPrice: number;
  quantity: number;
  variantLabel?: string;
  isSubscription?: boolean;
  category?: string;
}

interface CartContextValue {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
  subtotal: number;
  totalItems: number;
  amountToFreeShipping: number;
  freeShippingProgress: number;
}

const STORAGE_KEY = 'cypher_cart_v1';

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      if (typeof window === 'undefined') return [];
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  const openCart = useCallback(() => { track('view_cart'); setIsOpen(true); }, []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const addItem = useCallback(
    (incoming: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
      const qtyToAdd = incoming.quantity ?? 1;
      setItems(prev => {
        const existing = prev.find(i => i.key === incoming.key);
        if (existing) {
          return prev.map(i =>
            i.key === incoming.key ? { ...i, quantity: i.quantity + qtyToAdd } : i
          );
        }
        return [...prev, { ...incoming, quantity: qtyToAdd }];
      });
      track('add_to_cart', {
        product_id: incoming.productId,
        name: incoming.name,
        value: incoming.unitPrice,
        quantity: qtyToAdd,
        category: incoming.category,
        subscription: incoming.isSubscription ?? false,
      });
      setIsOpen(true);
    },
    []
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems(prev =>
      prev
        .map(item =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter(item => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key: string) => {
    setItems(prev => prev.filter(item => item.key !== key));
  }, []);

  const clearCart = useCallback(() => setItems([]), []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [items]
  );

  const totalItems = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const amountToFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        subtotal,
        totalItems,
        amountToFreeShipping,
        freeShippingProgress,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

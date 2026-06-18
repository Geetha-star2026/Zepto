"use client";

import { useState, useEffect, useCallback } from "react";
import type { Product } from "./products-data";

export type CartItem = {
  product: Product;
  quantity: number;
};

const CART_KEY = "zepto-cart-items";

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(CART_KEY);
    return raw ? (JSON.parse(raw) as CartItem[]) : [];
  } catch {
    return [];
  }
}

const CART_UPDATED = "zepto-cart-updated";

function writeCart(items: CartItem[]): void {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  window.dispatchEvent(new CustomEvent(CART_UPDATED));
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(readCart());
    const sync = () => setItems(readCart());
    window.addEventListener(CART_UPDATED, sync);
    return () => window.removeEventListener(CART_UPDATED, sync);
  }, []);

  const persist = useCallback((next: CartItem[]) => {
    setItems(next);
    writeCart(next);
  }, []);

  const addItem = useCallback(
    (product: Product) => {
      const existing = items.find((i) => i.product.id === product.id);
      if (existing) {
        persist(
          items.map((i) =>
            i.product.id === product.id
              ? { ...i, quantity: i.quantity + 1 }
              : i
          )
        );
      } else {
        persist([...items, { product, quantity: 1 }]);
      }
    },
    [items, persist]
  );

  const removeItem = useCallback(
    (productId: string) => {
      persist(items.filter((i) => i.product.id !== productId));
    },
    [items, persist]
  );

  const updateQuantity = useCallback(
    (productId: string, qty: number) => {
      if (qty <= 0) {
        persist(items.filter((i) => i.product.id !== productId));
      } else {
        persist(
          items.map((i) =>
            i.product.id === productId ? { ...i, quantity: qty } : i
          )
        );
      }
    },
    [items, persist]
  );

  const clearCart = useCallback(() => persist([]), [persist]);

  const subtotal = items.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  return {
    items,
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    subtotal,
    totalItems,
  };
}

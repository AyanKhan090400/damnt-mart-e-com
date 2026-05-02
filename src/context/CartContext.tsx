"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

export type CartItem = { id: string; qty: number };

const CART_STORAGE_KEY = "ecom_cart_v1";

function readCart(): CartItem[] {
  if (typeof window === "undefined") return [];
  const raw = window.localStorage.getItem(CART_STORAGE_KEY);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as CartItem[];
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter((x) => typeof x?.id === "string" && typeof x?.qty === "number")
      .map((x) => ({ id: x.id, qty: Math.max(1, Math.floor(x.qty)) }));
  } catch {
    return [];
  }
}

function writeCart(items: CartItem[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
}

type CartContextValue = {
  items: CartItem[];
  count: number;
  add: (id: string, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    setItems(readCart());
  }, []);

  useEffect(() => {
    writeCart(items);
  }, [items]);

  const value = useMemo<CartContextValue>(() => {
    return {
      items,
      count: items.reduce((sum, it) => sum + it.qty, 0),
      add: (id: string, qty = 1) => {
        setItems((prev) => {
          const copy = [...prev];
          const idx = copy.findIndex((x) => x.id === id);
          if (idx >= 0) copy[idx] = { ...copy[idx], qty: copy[idx].qty + qty };
          else copy.push({ id, qty });
          return copy;
        });
      },
      remove: (id: string) => {
        setItems((prev) => prev.filter((x) => x.id !== id));
      },
      setQty: (id: string, qty: number) => {
        setItems((prev) => {
          const nextQty = Math.max(1, Math.floor(qty));
          const copy = [...prev];
          const idx = copy.findIndex((x) => x.id === id);
          if (idx >= 0) copy[idx] = { ...copy[idx], qty: nextQty };
          return copy;
        });
      },
      clear: () => setItems([]),
    };
  }, [items]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within <CartProvider>.");
  return ctx;
}


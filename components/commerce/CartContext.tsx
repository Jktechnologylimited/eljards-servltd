"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { getProduct, type Product } from "@/lib/data/products";

export interface CartLine {
  slug: string;
  quantity: number;
}

export interface OrderRecord {
  orderNumber: string;
  createdAt: string;
  status: "confirmed" | "processing" | "shipped";
  items: { slug: string; name: string; price: number; quantity: number }[];
  subtotal: number;
  shipping: number;
  vat: number;
  total: number;
  billing: {
    fullName: string;
    email: string;
    phone: string;
    company?: string;
    address: string;
    state: string;
    city: string;
  };
  deliveryOption: "standard" | "express";
  paymentMethod: "paystack" | "bank_transfer" | "pay_on_delivery";
}

interface CartContextValue {
  lines: CartLine[];
  addItem: (slug: string, quantity?: number) => void;
  updateQuantity: (slug: string, quantity: number) => void;
  removeItem: (slug: string) => void;
  clearCart: () => void;
  cartProducts: { product: Product; quantity: number }[];
  subtotal: number;
  itemCount: number;
  lastOrder: OrderRecord | null;
  placeOrder: (input: Omit<OrderRecord, "orderNumber" | "createdAt" | "status" | "items" | "subtotal" | "shipping" | "vat" | "total">) => OrderRecord;
  getOrder: (orderNumber: string) => OrderRecord | null;
}

const CART_KEY = "eljards_cart_v1";
const ORDERS_KEY = "eljards_orders_v1";
const SHIPPING_FLAT = 0; // "Free" per Batch 03 mockup for standard delivery
const EXPRESS_SHIPPING = 5000;
const VAT_RATE = 0.075;

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate from localStorage on mount only (avoids SSR/client mismatch).
  useEffect(() => {
    try {
      const raw = localStorage.getItem(CART_KEY);
      if (raw) setLines(JSON.parse(raw));
    } catch {
      // ignore corrupt storage
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(CART_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  function addItem(slug: string, quantity = 1) {
    setLines((prev) => {
      const existing = prev.find((l) => l.slug === slug);
      if (existing) {
        return prev.map((l) => (l.slug === slug ? { ...l, quantity: l.quantity + quantity } : l));
      }
      return [...prev, { slug, quantity }];
    });
  }

  function updateQuantity(slug: string, quantity: number) {
    if (quantity <= 0) return removeItem(slug);
    setLines((prev) => prev.map((l) => (l.slug === slug ? { ...l, quantity } : l)));
  }

  function removeItem(slug: string) {
    setLines((prev) => prev.filter((l) => l.slug !== slug));
  }

  function clearCart() {
    setLines([]);
  }

  const cartProducts = lines
    .map((l) => {
      const product = getProduct(l.slug);
      return product ? { product, quantity: l.quantity } : null;
    })
    .filter((x): x is { product: Product; quantity: number } => x !== null);

  const subtotal = cartProducts.reduce((sum, l) => sum + l.product.price * l.quantity, 0);
  const itemCount = lines.reduce((sum, l) => sum + l.quantity, 0);

  function placeOrder(
    input: Omit<OrderRecord, "orderNumber" | "createdAt" | "status" | "items" | "subtotal" | "shipping" | "vat" | "total">
  ): OrderRecord {
    const shipping = input.deliveryOption === "express" ? EXPRESS_SHIPPING : SHIPPING_FLAT;
    const vat = Math.round(subtotal * VAT_RATE);
    const total = subtotal + shipping + vat;

    const order: OrderRecord = {
      orderNumber: `ELD-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 89999)}`,
      createdAt: new Date().toISOString(),
      status: "confirmed",
      items: cartProducts.map((l) => ({
        slug: l.product.slug,
        name: l.product.name,
        price: l.product.price,
        quantity: l.quantity,
      })),
      subtotal,
      shipping,
      vat,
      total,
      ...input,
    };

    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const existing: OrderRecord[] = raw ? JSON.parse(raw) : [];
      localStorage.setItem(ORDERS_KEY, JSON.stringify([...existing, order]));
    } catch {
      // ignore storage failure — order still returned/used in-memory
    }

    setLastOrder(order);
    clearCart();
    return order;
  }

  function getOrder(orderNumber: string): OrderRecord | null {
    try {
      const raw = localStorage.getItem(ORDERS_KEY);
      const existing: OrderRecord[] = raw ? JSON.parse(raw) : [];
      return existing.find((o) => o.orderNumber === orderNumber) ?? null;
    } catch {
      return null;
    }
  }

  return (
    <CartContext.Provider
      value={{
        lines,
        addItem,
        updateQuantity,
        removeItem,
        clearCart,
        cartProducts,
        subtotal,
        itemCount,
        lastOrder,
        placeOrder,
        getOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}

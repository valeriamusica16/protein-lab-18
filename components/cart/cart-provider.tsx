"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { toast } from "sonner";

import { addToCart, type CartLine } from "@/components/cart/cart-store";
import { getProduct } from "@/lib/menu";
import { changesFor, kcalOf, nutrientsFor, priceFor, type ProductConfig } from "@/lib/nutrition";

type CartContextValue = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
  openCart: () => void;
  addItem: (slug: string, config: ProductConfig, quantity?: number) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [isOpen, setOpen] = useState(false);
  const openCart = useCallback(() => setOpen(true), []);

  const addItem = useCallback((slug: string, config: ProductConfig, quantity = 1) => {
    const product = getProduct(slug);
    if (!product) return;
    addToCart(slug, config, quantity);
    const changes = changesFor(product, config);
    const detail = [quantity > 1 ? `${quantity} unidades` : "", ...changes].filter(Boolean).join(" · ");
    toast.success(`${product.name} está en tu pedido`, {
      description: detail || undefined,
      action: { label: "Ver pedido", onClick: () => setOpen(true) },
    });
  }, []);

  const value = useMemo(() => ({ isOpen, setOpen, openCart, addItem }), [isOpen, openCart, addItem]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart debe usarse dentro de CartProvider");
  return context;
}

export function summarizeCart(lines: readonly CartLine[]) {
  const items = lines.flatMap((line) => {
    const product = getProduct(line.slug);
    if (!product) return [];
    const nutrients = nutrientsFor(product, line.config);
    const unitPrice = priceFor(product, line.config);
    return [
      {
        line,
        product,
        nutrients,
        unitPrice,
        total: unitPrice * line.quantity,
        kcal: kcalOf(nutrients),
        changes: changesFor(product, line.config),
      },
    ];
  });

  return {
    items,
    count: items.reduce((total, item) => total + item.line.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.total, 0),
    protein: items.reduce((total, item) => total + item.nutrients.protein * item.line.quantity, 0),
    kcal: items.reduce((total, item) => total + item.kcal * item.line.quantity, 0),
  };
}

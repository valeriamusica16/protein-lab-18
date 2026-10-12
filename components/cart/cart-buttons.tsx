"use client";

import type { ComponentProps } from "react";
import { ShoppingBag } from "lucide-react";

import { useCart, summarizeCart } from "@/components/cart/cart-provider";
import { useCartLines } from "@/components/cart/cart-store";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CartButton() {
  const { openCart } = useCart();
  const { count } = summarizeCart(useCartLines());
  const label = count === 0 ? "Abrir tu pedido" : `Abrir tu pedido, ${count} ${count === 1 ? "producto" : "productos"}`;

  return (
    <Button className="h-10 gap-2.5 rounded-full pr-1.5 pl-3.5 sm:pl-4" aria-label={label} onClick={openCart}>
      <ShoppingBag className="size-4 sm:hidden" />
      <span className="eyebrow hidden sm:inline">Pedido</span>
      <span
        className={cn(
          "grid h-7 min-w-7 place-items-center rounded-full px-1.5 text-xs font-medium tabular-nums transition-colors",
          count > 0 ? "bg-background text-foreground" : "bg-background/15 text-background/75",
        )}
      >
        {count}
      </span>
    </Button>
  );
}

export function OpenCartButton({ onClick, ...props }: ComponentProps<typeof Button>) {
  const { openCart } = useCart();
  return (
    <Button
      onClick={(event) => {
        onClick?.(event);
        openCart();
      }}
      {...props}
    />
  );
}

"use client";

import { Plus } from "lucide-react";

import { useCart } from "@/components/cart/cart-provider";
import { Button } from "@/components/ui/button";
import type { Product } from "@/lib/menu";
import { defaultConfig } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

export function QuickAddButton({ product, className }: { product: Product; className?: string }) {
  const { addItem } = useCart();
  return (
    <Button
      size="icon-lg"
      className={cn("relative z-10 size-9 rounded-full", className)}
      aria-label={`Añadir ${product.name} al pedido`}
      onClick={() => addItem(product.slug, defaultConfig(product))}
    >
      <Plus />
    </Button>
  );
}

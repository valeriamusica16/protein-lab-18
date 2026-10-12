import Link from "next/link";

import { FramedProductArt } from "@/components/art/product-art";
import { AllergenIcons } from "@/components/product/allergen-chips";
import { MacroBar } from "@/components/product/macro-bar";
import { QuickAddButton } from "@/components/product/add-to-cart-button";
import { formatGrams, formatPrice } from "@/lib/format";
import { dayName, getCategory, type Product } from "@/lib/menu";
import { allergensFor, defaultConfig, isVeganFor, kcalOf } from "@/lib/nutrition";

export function ProductCard({ product }: { product: Product }) {
  const config = defaultConfig(product);
  const allergens = allergensFor(product, config);
  const vegan = isVeganFor(product, config);
  const label = dayName(product) ?? product.code;

  return (
    <article className="group relative flex overflow-hidden rounded-2xl border border-border bg-card transition-[border-color,box-shadow] duration-300 hover:border-foreground/20 hover:shadow-[0_28px_56px_-40px_rgb(0_0_0/0.35)] sm:flex-col">
      <div className="relative w-[7.5rem] shrink-0 overflow-hidden bg-studio sm:aspect-[5/4] sm:w-auto">
        <div className="absolute inset-x-3 top-3 z-10 flex flex-col items-start gap-1.5 sm:inset-x-4 sm:top-4 sm:flex-row sm:items-center sm:justify-between">
          <span className="eyebrow text-[0.58rem] text-foreground/55">{label}</span>
          {product.badge ? (
            <span className="rounded-full bg-foreground px-2.5 py-1 text-[0.55rem] font-medium tracking-[0.2em] text-background uppercase">
              {product.badge}
            </span>
          ) : null}
        </div>
        <FramedProductArt
          art={product.art}
          frame="card"
          artClassName="transition-transform duration-500 ease-out group-hover:-translate-y-1.5"
        />
      </div>
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="eyebrow text-[0.58rem] text-muted-foreground">{getCategory(product.category).kind}</p>
        <h3 className="mt-1.5 text-[0.95rem] leading-snug font-medium tracking-[0.12em] uppercase sm:text-base">
          <Link
            href={`/carta/${product.slug}`}
            className="outline-none after:absolute after:inset-0 after:rounded-2xl focus-visible:after:ring-3 focus-visible:after:ring-ring/25"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-1.5 line-clamp-2 text-[0.82rem] leading-snug text-muted-foreground sm:text-sm">
          {product.summary}
        </p>
        <div className="mt-3 flex items-end justify-between gap-3 sm:mt-5">
          <p className="leading-none">
            <span className="text-[2.1rem] font-light tracking-tight tabular-nums sm:text-[2.5rem]">
              {formatGrams(product.nutrients.protein)}
            </span>
            <span className="ml-1 text-sm">g</span>
            <span className="mt-1.5 block text-xs text-muted-foreground">de proteína</span>
          </p>
          <p className="text-right text-xs text-muted-foreground">
            <span className="block text-sm font-medium text-foreground tabular-nums">
              {kcalOf(product.nutrients)} kcal
            </span>
            {vegan ? "Vegano" : "Por porción"}
          </p>
        </div>
        <MacroBar nutrients={product.nutrients} className="mt-3" />
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-3 sm:pt-4">
          <AllergenIcons allergens={allergens} />
          <div className="ml-auto flex shrink-0 items-center gap-2.5">
            <span className="text-sm font-medium tabular-nums">{formatPrice(product.price)}</span>
            <QuickAddButton product={product} />
          </div>
        </div>
      </div>
    </article>
  );
}

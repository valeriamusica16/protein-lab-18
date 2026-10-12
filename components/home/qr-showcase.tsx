"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Copy } from "lucide-react";

import { FramedProductArt } from "@/components/art/product-art";
import { AllergenIcon } from "@/components/brand/icons";
import { Logo } from "@/components/brand/logo";
import { MacroTrack } from "@/components/product/macro-bar";
import { QrCode, QrPlaceholder } from "@/components/qr/qr-code";
import { Button } from "@/components/ui/button";
import { useOrigin } from "@/hooks/use-browser";
import { copyLink } from "@/lib/clipboard";
import { formatGrams } from "@/lib/format";
import { ALLERGEN_LABEL, PRODUCTS, QR_SHOWCASE_SLUGS, type Product } from "@/lib/menu";
import { allergensFor, defaultConfig, kcalOf } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const SHOWCASE = QR_SHOWCASE_SLUGS.map((slug) => PRODUCTS.find((product) => product.slug === slug)).filter(
  (product): product is Product => product !== undefined,
);

function PhonePreview({ product }: { product: Product }) {
  const allergens = allergensFor(product, defaultConfig(product));
  return (
    <div className="relative w-[44%] max-w-52 rotate-2 rounded-[2.2rem] border-[6px] border-[#161616] bg-[#161616] shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]">
      <div className="absolute top-2 left-1/2 z-10 h-4 w-14 -translate-x-1/2 rounded-full bg-[#161616]" aria-hidden="true" />
      <div className="overflow-hidden rounded-[1.75rem] bg-background text-foreground">
        <div className="relative h-36 bg-studio sm:h-40">
          <FramedProductArt key={product.slug} art={product.art} frame="phone" className="animate-in fade-in-0 duration-500" />
        </div>
        <div className="space-y-3 p-3.5">
          <div>
            <p className="text-[0.8rem] leading-none font-medium tracking-[0.12em] uppercase">{product.name}</p>
            <p className="mt-1.5 line-clamp-1 text-[0.62rem] text-muted-foreground">{product.summary}</p>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl leading-none font-light tabular-nums">
              {formatGrams(product.nutrients.protein)}
              <span className="text-sm">g</span>
            </p>
            <p className="text-right text-[0.62rem] text-muted-foreground">
              <span className="block text-sm font-medium text-foreground tabular-nums">{kcalOf(product.nutrients)}</span>
              kcal
            </p>
          </div>
          <div className="space-y-2">
            <MacroTrack nutrients={product.nutrients} />
          </div>
          <div className="flex flex-wrap gap-1">
            {allergens.map((allergen) => (
              <span
                key={allergen}
                className="inline-flex items-center gap-1 rounded-full border border-foreground/12 px-1.5 py-0.5 text-[0.55rem]"
              >
                <AllergenIcon allergen={allergen} className="size-2.5 shrink-0" />
                {ALLERGEN_LABEL[allergen]}
              </span>
            ))}
          </div>
          <div className="rounded-full bg-foreground py-1.5 text-center text-[0.6rem] font-medium text-background">
            Personalizar y pedir
          </div>
        </div>
      </div>
    </div>
  );
}

export function QrShowcase({ intro }: { intro: ReactNode }) {
  const [slug, setSlug] = useState(SHOWCASE[0]?.slug ?? "");
  const origin = useOrigin();
  const product = SHOWCASE.find((item) => item.slug === slug) ?? SHOWCASE[0];
  const path = `/carta/${product.slug}`;
  const url = `${origin}${path}`;

  return (
    <div className="grid grid-cols-1 gap-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16">
      <div>
        {intro}
        <div className="mt-10">
          <p className="eyebrow text-muted-foreground">Prueba con otro producto</p>
          <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Producto del QR">
            {SHOWCASE.map((item) => {
              const active = item.slug === product.slug;
              return (
                <button
                  key={item.slug}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSlug(item.slug)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[0.82rem] font-medium transition-colors",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/12 text-foreground/75 hover:border-foreground/40 hover:text-foreground",
                  )}
                >
                  {item.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div>
        <div className="relative flex items-end justify-center gap-4 overflow-hidden rounded-[2rem] bg-studio px-4 pt-14 pb-10 sm:gap-8 sm:px-10">
          <div className="relative w-[52%] max-w-60 -rotate-3 rounded-[1.5rem] border border-foreground/10 bg-background p-4 shadow-[0_30px_60px_-36px_rgb(0_0_0/0.35)] sm:p-5">
            <div className="flex items-start justify-between gap-2">
              <Logo className="text-[0.85rem]" />
              <span className="rounded-full bg-foreground px-2 py-0.5 text-[0.5rem] font-medium tracking-[0.18em] text-background uppercase">
                Escanéame
              </span>
            </div>
            <div className="mt-4 aspect-square">
              {origin ? (
                <QrCode value={url} label={`Código QR que abre la ficha de ${product.name}`} />
              ) : (
                <QrPlaceholder />
              )}
            </div>
            <p className="mt-4 text-sm leading-none font-medium tracking-[0.14em] uppercase sm:text-base">
              {product.name}
            </p>
            <p className="mt-1.5 font-serif text-sm text-foreground/70 italic">Know your protein</p>
          </div>
          <PhonePreview product={product} />
        </div>

        <div className="mt-4 flex flex-col gap-3 rounded-2xl border border-border p-3 pl-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="min-w-0 truncate text-xs text-muted-foreground">
            <span className="text-foreground/40">El QR abre</span> {origin ? url : path}
          </p>
          <div className="flex shrink-0 flex-wrap gap-2">
            <Button variant="ghost" className="h-10 rounded-full px-4" onClick={() => copyLink(url)} disabled={!origin}>
              <Copy />
              Copiar enlace
            </Button>
            <Button asChild className="h-10 rounded-full px-4">
              <Link href={path}>
                Abrir la ficha
                <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

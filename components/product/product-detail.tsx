"use client";

import { useState } from "react";
import { Check, Copy, Minus, Plus, RotateCcw } from "lucide-react";

import { FramedProductArt } from "@/components/art/product-art";
import { useCart } from "@/components/cart/cart-provider";
import { AllergenPills } from "@/components/product/allergen-chips";
import { MACROS, MacroBar } from "@/components/product/macro-bar";
import { ProteinBreakdown } from "@/components/product/protein-breakdown";
import { QrCode, QrPlaceholder } from "@/components/qr/qr-code";
import { Button } from "@/components/ui/button";
import { useOrigin } from "@/hooks/use-browser";
import { copyLink } from "@/lib/clipboard";
import { formatGrams, formatPercent, formatPrice, joinList } from "@/lib/format";
import {
  ALLERGEN_LABEL,
  OPTION_GROUPS,
  PRODUCTS,
  dayName,
  getCategory,
  getProduct,
  type Option,
  type OptionGroupId,
  type Product,
} from "@/lib/menu";
import {
  allergensFor,
  availableBoosters,
  availableOptions,
  claimsFor,
  configKey,
  customizableGroups,
  defaultConfig,
  energyShares,
  hasNoAddedSugar,
  ingredientsFor,
  isVeganFor,
  kcalOf,
  nutrientsFor,
  priceFor,
  proteinSourcesFor,
  tracesFor,
  type ProductConfig,
} from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const CARD =
  "rounded-2xl border border-foreground/12 transition-colors has-checked:border-foreground has-checked:bg-foreground has-checked:text-background has-focus-visible:ring-3 has-focus-visible:ring-ring/30 hover:border-foreground/40";

function pluralDay(day: string) {
  const lower = day.toLowerCase();
  return lower.endsWith("s") ? lower : `${lower}s`;
}

function signedPrice(value: number) {
  if (value === 0) return "";
  return `${value > 0 ? "+" : "−"}${formatPrice(Math.abs(value))}`;
}

function OptionGroup({
  product,
  group,
  config,
  onSelect,
}: {
  product: Product;
  group: OptionGroupId;
  config: ProductConfig;
  onSelect: (group: OptionGroupId, id: string) => void;
}) {
  const options = availableOptions(product, group);
  const original = options.find((option) => option.id === product.defaults[group]);
  const name = `${product.slug}-${group}`;
  const isProtein = group === "protein";

  return (
    <fieldset>
      <legend className="eyebrow text-muted-foreground">{OPTION_GROUPS[group].title}</legend>
      <div className={cn("mt-3", isProtein ? "grid grid-cols-1 gap-2 sm:grid-cols-3" : "flex flex-wrap gap-2")}>
        {options.map((option) => {
          const priceDelta = option.price - (original?.price ?? 0);
          return (
            <label
              key={option.id}
              className={cn(
                CARD,
                "group/option cursor-pointer",
                isProtein
                  ? "flex items-center justify-between gap-3 p-3.5 sm:flex-col sm:items-start sm:justify-start sm:gap-0"
                  : "inline-flex items-center gap-2 rounded-full px-4 py-2.5",
              )}
            >
              <input
                type="radio"
                name={name}
                value={option.id}
                checked={config[group] === option.id}
                onChange={() => onSelect(group, option.id)}
                className="sr-only"
              />
              {isProtein ? (
                <>
                  <span className="min-w-0">
                    <span className="block text-[0.82rem] leading-snug font-medium">{option.label}</span>
                    <span className="mt-1 block text-xs text-muted-foreground group-has-checked/option:text-background/65">
                      {option.detail}
                    </span>
                  </span>
                  <span className="shrink-0 text-right text-xs tabular-nums sm:mt-auto sm:pt-3 sm:text-left">
                    {formatGrams(option.nutrients.protein)} g proteína
                    {priceDelta !== 0 ? (
                      <span className="block sm:inline">
                        <span className="hidden sm:inline"> · </span>
                        {signedPrice(priceDelta)}
                      </span>
                    ) : null}
                  </span>
                </>
              ) : (
                <>
                  <span className="text-[0.82rem] font-medium">{option.label}</span>
                  {priceDelta !== 0 ? (
                    <span className="text-xs text-muted-foreground tabular-nums group-has-checked/option:text-background/65">
                      {signedPrice(priceDelta)}
                    </span>
                  ) : null}
                </>
              )}
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function boosterEffect(booster: Option) {
  return booster.nutrients.protein >= 1 ? `+${formatGrams(booster.nutrients.protein)} g proteína` : booster.detail;
}

function BoosterGroup({
  product,
  config,
  onToggle,
}: {
  product: Product;
  config: ProductConfig;
  onToggle: (id: string) => void;
}) {
  const boosters = availableBoosters(product);
  if (boosters.length === 0) return null;
  return (
    <fieldset>
      <legend className="eyebrow text-muted-foreground">{getCategory(product.category).boostersTitle}</legend>
      <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
        {boosters.map((booster) => {
          const active = config.boosters.includes(booster.id);
          return (
            <label key={booster.id} className={cn(CARD, "group/option flex cursor-pointer items-center gap-3 p-3")}>
              <input type="checkbox" checked={active} onChange={() => onToggle(booster.id)} className="sr-only" />
              <span className="grid size-6 shrink-0 place-items-center rounded-full bg-muted text-foreground group-has-checked/option:bg-background">
                {active ? <Check className="size-3.5" /> : <Plus className="size-3.5" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-[0.82rem] leading-snug font-medium">
                  {booster.label}{" "}
                  <span className="font-normal whitespace-nowrap opacity-60">{booster.detail.split(" · ")[0]}</span>
                </span>
                <span className="block truncate text-xs text-muted-foreground group-has-checked/option:text-background/65">
                  {boosterEffect(booster)}
                </span>
              </span>
              <span className="shrink-0 text-xs tabular-nums">+{formatPrice(booster.price)}</span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}

function ShareCard({ product }: { product: Product }) {
  const origin = useOrigin();
  const url = `${origin}/carta/${product.slug}`;
  return (
    <div className="mt-4 flex items-center gap-4 rounded-2xl border border-border p-3 pr-4">
      <div className="size-20 shrink-0 rounded-xl border border-border bg-background p-1.5">
        {origin ? <QrCode value={url} label={`Código QR de la ficha de ${product.name}`} /> : <QrPlaceholder />}
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium">El QR de esta ficha</p>
        <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
          Así se imprime en el vaso, el empaque o el mostrador.
        </p>
        <button
          type="button"
          onClick={() => copyLink(url)}
          disabled={!origin}
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium underline decoration-foreground/25 underline-offset-4 transition-colors hover:decoration-foreground disabled:opacity-50"
        >
          <Copy className="size-3.5" />
          Copiar enlace
        </button>
      </div>
    </div>
  );
}

function NutritionTable({ product, config }: { product: Product; config: ProductConfig }) {
  const nutrients = nutrientsFor(product, config);
  const shares = energyShares(nutrients);
  return (
    <div>
      <table className="w-full text-sm">
        <caption className="sr-only">Información nutricional por porción de {product.name}</caption>
        <thead>
          <tr className="text-left text-xs text-muted-foreground">
            <th scope="col" className="pb-2 font-normal">
              Por porción
            </th>
            <th scope="col" className="pb-2 text-right font-normal">
              Cantidad
            </th>
            <th scope="col" className="pb-2 text-right font-normal">
              Energía
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border border-y border-border">
          <tr>
            <th scope="row" className="py-2.5 text-left font-normal">
              Energía
            </th>
            <td className="py-2.5 text-right font-medium tabular-nums">{kcalOf(nutrients)} kcal</td>
            <td className="py-2.5 text-right text-muted-foreground tabular-nums">100&nbsp;%</td>
          </tr>
          {MACROS.map((macro) => (
            <tr key={macro.key}>
              <th scope="row" className="py-2.5 text-left font-normal">
                <span className="inline-flex items-center gap-2">
                  <span className={cn("size-2 rounded-full", macro.color)} aria-hidden="true" />
                  {macro.label}
                </span>
              </th>
              <td className="py-2.5 text-right font-medium tabular-nums">{formatGrams(nutrients[macro.key])} g</td>
              <td className="py-2.5 text-right text-muted-foreground tabular-nums">{formatPercent(shares[macro.key])}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
        Porción: {product.serving.toLowerCase()}. Energía calculada con 4 kcal por gramo de proteína y de
        carbohidratos, y 9 kcal por gramo de grasa.
      </p>
    </div>
  );
}

export function ProductDetail({ slug }: { slug: string }) {
  const product = getProduct(slug) ?? PRODUCTS[0];
  const { addItem } = useCart();
  const [config, setConfig] = useState<ProductConfig>(() => defaultConfig(product));
  const [quantity, setQuantity] = useState(1);

  const nutrients = nutrientsFor(product, config);
  const price = priceFor(product, config);
  const allergens = allergensFor(product, config);
  const traces = tracesFor(allergens);
  const claims = claimsFor(product, config);
  const vegan = isVeganFor(product, config);
  const sugarFree = hasNoAddedSugar(product, config);
  const groups = customizableGroups(product);
  const category = getCategory(product.category);
  const day = dayName(product);
  const customized = configKey(product.slug, config) !== configKey(product.slug, defaultConfig(product));

  const selectOption = (group: OptionGroupId, id: string) => setConfig((current) => ({ ...current, [group]: id }));
  const toggleBooster = (id: string) =>
    setConfig((current) => ({
      ...current,
      boosters: current.boosters.includes(id)
        ? current.boosters.filter((value) => value !== id)
        : [...current.boosters, id],
    }));

  return (
    <>
      <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-studio sm:aspect-[5/4] lg:aspect-[4/5]">
            <div className="absolute inset-x-5 top-5 z-10 flex items-start justify-between sm:inset-x-6 sm:top-6">
              <span className="eyebrow text-[0.6rem] text-foreground/55">
                {product.code} · {category.kind}
              </span>
              {product.badge ? (
                <span className="rounded-full bg-foreground px-2.5 py-1 text-[0.58rem] font-medium tracking-[0.2em] text-background uppercase">
                  {product.badge}
                </span>
              ) : null}
            </div>
            <FramedProductArt
              art={product.art}
              frame="hero"
              label={`Ilustración de ${product.name}`}
              artClassName="animate-float"
            />
            <div className="absolute top-[22%] left-5 animate-float rounded-2xl bg-background px-4 py-3 shadow-[0_16px_32px_-18px_rgb(0_0_0/0.3)] [--float-rotate:-3deg] [animation-delay:-2s] sm:left-8">
              <p className="text-3xl leading-none font-light tabular-nums sm:text-4xl">
                {formatGrams(nutrients.protein)}
                <span className="ml-0.5 text-base">g</span>
              </p>
              <p className="eyebrow mt-1.5 text-[0.55rem] text-muted-foreground">Proteína</p>
            </div>
            <div className="absolute top-[30%] right-5 animate-float rounded-2xl bg-background px-4 py-3 shadow-[0_16px_32px_-18px_rgb(0_0_0/0.3)] [--float-rotate:4deg] [animation-delay:-4.5s] sm:right-8">
              <p className="text-2xl leading-none font-light tabular-nums sm:text-3xl">{kcalOf(nutrients)}</p>
              <p className="eyebrow mt-1.5 text-[0.55rem] text-muted-foreground">kcal</p>
            </div>
            <div className="absolute bottom-5 left-5 flex flex-wrap gap-1.5 sm:bottom-6 sm:left-6">
              {sugarFree ? (
                <span className="rounded-full bg-foreground px-3 py-1.5 text-[0.58rem] font-medium tracking-[0.18em] text-background uppercase">
                  Sin azúcar añadido
                </span>
              ) : null}
              {vegan ? (
                <span className="rounded-full bg-background px-3 py-1.5 text-[0.58rem] font-medium tracking-[0.18em] uppercase">
                  Vegano
                </span>
              ) : null}
            </div>
          </div>
          <ShareCard product={product} />
        </div>

        <div>
          <p className="eyebrow text-muted-foreground">
            {category.kind}
            {day ? ` · el de los ${pluralDay(day)}` : ""}
          </p>
          <h1 className="mt-4 text-[clamp(2.2rem,5vw,3.4rem)] leading-none font-medium tracking-[0.1em] uppercase">
            {product.name}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            {product.description}
          </p>

          <ul className="mt-6 flex flex-wrap gap-1.5" aria-label="Destacados">
            {claims.slice(0, 3).map((claim) => (
              <li
                key={claim.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-foreground/12 px-3 py-1.5 text-xs"
              >
                <Check className="size-3.5" />
                {claim.label}
              </li>
            ))}
          </ul>

          <div className="mt-8 rounded-2xl border border-border bg-paper p-5 sm:p-6">
            <div className="flex items-end justify-between gap-4">
              <p className="leading-none">
                <span className="text-6xl font-light tracking-tight tabular-nums">{formatGrams(nutrients.protein)}</span>
                <span className="ml-1 text-xl">g</span>
                <span className="mt-2 block text-xs text-muted-foreground">de proteína por porción</span>
              </p>
              <p className="text-right text-xs text-muted-foreground">
                <span className="block text-2xl font-light text-foreground tabular-nums">{kcalOf(nutrients)} kcal</span>
                {product.serving}
              </p>
            </div>
            <MacroBar nutrients={nutrients} className="mt-5" />
          </div>

          {groups.length > 0 || availableBoosters(product).length > 0 ? (
            <div className="mt-10 space-y-7">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-2xl font-light tracking-tight">
                  Hazlo <span className="font-serif text-[1.12em] italic">tuyo.</span>
                </h2>
                {customized ? (
                  <button
                    type="button"
                    onClick={() => setConfig(defaultConfig(product))}
                    className="inline-flex items-center gap-1.5 text-xs text-muted-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground"
                  >
                    <RotateCcw className="size-3.5" />
                    Receta original
                  </button>
                ) : null}
              </div>
              {groups.map((group) => (
                <OptionGroup key={group} product={product} group={group} config={config} onSelect={selectOption} />
              ))}
              <BoosterGroup product={product} config={config} onToggle={toggleBooster} />
            </div>
          ) : null}

          <div className="mt-8 flex items-center gap-3">
            <div className="flex h-12 shrink-0 items-center rounded-full border border-border">
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                className="grid h-12 w-10 place-items-center rounded-full text-foreground/70 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 sm:w-12 disabled:opacity-40"
                disabled={quantity === 1}
                aria-label="Restar uno"
              >
                <Minus className="size-4" />
              </button>
              <span className="w-6 text-center font-medium tabular-nums" aria-live="polite">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((value) => Math.min(20, value + 1))}
                className="grid h-12 w-10 place-items-center rounded-full text-foreground/70 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30 sm:w-12"
                aria-label="Sumar uno"
              >
                <Plus className="size-4" />
              </button>
            </div>
            <Button
              size="lg"
              className="h-12 min-w-0 flex-1 justify-between rounded-full px-5 text-[0.95rem] sm:px-6"
              onClick={() => {
                addItem(product.slug, config, quantity);
                setQuantity(1);
              }}
            >
              <span>
                Añadir<span className="hidden sm:inline"> al pedido</span>
              </span>
              <span className="tabular-nums">{formatPrice(price * quantity)}</span>
            </Button>
          </div>
          <p className="mt-3 text-xs text-muted-foreground">
            Precio y valores de ejemplo. El pedido se envía por WhatsApp desde tu bolsa.
          </p>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-12 border-t border-border pt-12 lg:grid-cols-3">
        <section aria-labelledby="ficha-proteina" className="@container">
          <h2 id="ficha-proteina" className="eyebrow text-muted-foreground">
            De dónde viene la proteína
          </h2>
          <p className="mt-4 mb-5 text-3xl font-light tracking-tight tabular-nums">
            {formatGrams(nutrients.protein)} g <span className="text-base text-muted-foreground">en total</span>
          </p>
          <ProteinBreakdown
            sources={proteinSourcesFor(product, config)}
            total={nutrients.protein}
            listClassName="gap-y-2 text-sm @xl:grid-cols-1"
          />
        </section>
        <section aria-labelledby="ficha-ingredientes">
          <h2 id="ficha-ingredientes" className="eyebrow text-muted-foreground">
            Ingredientes
          </h2>
          <ul className="mt-4 divide-y divide-border border-y border-border text-sm">
            {ingredientsFor(product, config).map((item) => (
              <li key={item.name} className="flex items-baseline justify-between gap-4 py-2.5">
                <span>{item.name}</span>
                {item.detail ? (
                  <span className="shrink-0 text-right text-muted-foreground tabular-nums">{item.detail}</span>
                ) : null}
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby="ficha-nutricional">
          <h2 id="ficha-nutricional" className="eyebrow mb-4 text-muted-foreground">
            Información nutricional
          </h2>
          <NutritionTable product={product} config={config} />
        </section>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-2">
        <section aria-labelledby="ficha-alergenos" className="rounded-2xl border border-border p-6 sm:p-8">
          <h2 id="ficha-alergenos" className="eyebrow text-muted-foreground">
            Alérgenos
          </h2>
          <AllergenPills
            allergens={allergens}
            className="mt-4"
            pillClassName="px-3.5 py-2 text-sm"
            iconClassName="size-4"
          />
          {traces.length > 0 ? (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Puede tener trazas de{" "}
              {joinList(traces.map((allergen) => ALLERGEN_LABEL[allergen].toLowerCase()))}, porque preparamos todo en
              la misma barra. Si tienes una alergia severa, avísanos al pedir.
            </p>
          ) : null}
        </section>
        <section
          aria-labelledby="ficha-enfoque"
          className="rounded-2xl border border-dashed border-foreground/20 p-6 sm:p-8"
        >
          <h2 id="ficha-enfoque" className="eyebrow text-muted-foreground">
            Sin culpa, con contexto
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            Esta ficha no te dice si un producto es bueno o malo: te muestra qué tiene para que elijas según tu
            momento, tu objetivo y tu gusto. Si tienes una condición de salud o una alergia, consúltalo con tu
            profesional de confianza.
          </p>
        </section>
      </div>
    </>
  );
}

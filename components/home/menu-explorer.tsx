"use client";

import { useState } from "react";

import { ProductCard } from "@/components/product/product-card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { CATEGORIES, PRODUCTS, type CategoryId, type Product } from "@/lib/menu";
import { allergensFor, defaultConfig, isVeganFor, kcalOf } from "@/lib/nutrition";

type CategoryFilter = CategoryId | "todo";
type SortId = "destacados" | "proteina" | "calorias" | "precio";

const SORTS: { id: SortId; label: string; compare: (a: Product, b: Product) => number }[] = [
  { id: "destacados", label: "Destacados", compare: () => 0 },
  { id: "proteina", label: "Más proteína", compare: (a, b) => b.nutrients.protein - a.nutrients.protein },
  { id: "calorias", label: "Menos calorías", compare: (a, b) => kcalOf(a.nutrients) - kcalOf(b.nutrients) },
  { id: "precio", label: "Menor precio", compare: (a, b) => a.price - b.price },
];

function baseAllergens(product: Product) {
  return allergensFor(product, defaultConfig(product));
}

const FILTERS: { id: string; label: string; test: (product: Product) => boolean }[] = [
  { id: "proteina-30", label: "30 g+ proteína", test: (product) => product.nutrients.protein >= 30 },
  { id: "vegano", label: "Vegano", test: (product) => isVeganFor(product, defaultConfig(product)) },
  { id: "sin-lacteos", label: "Sin lácteos", test: (product) => !baseAllergens(product).includes("leche") },
  { id: "sin-gluten", label: "Sin gluten", test: (product) => !baseAllergens(product).includes("gluten") },
  {
    id: "sin-frutos-secos",
    label: "Sin maní ni frutos secos",
    test: (product) => {
      const allergens = baseAllergens(product);
      return !allergens.includes("mani") && !allergens.includes("frutos-secos");
    },
  },
];

const CATEGORY_ITEM =
  "h-10 shrink-0 gap-2 rounded-full px-3.5 text-[0.82rem] font-medium text-foreground/70 hover:bg-muted data-[state=on]:bg-foreground data-[state=on]:text-background sm:px-4";

const FILTER_ITEM =
  "h-10 shrink-0 rounded-full border border-foreground/12 bg-background px-4 text-[0.82rem] font-medium text-foreground/75 hover:border-foreground/30 hover:bg-background hover:text-foreground data-[state=on]:border-foreground data-[state=on]:bg-foreground data-[state=on]:text-background";

const GRID = "grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4";

function countLabel(count: number) {
  if (count === 0) return "Ningún producto con estos filtros";
  return `${count} ${count === 1 ? "producto" : "productos"}`;
}

export function MenuExplorer() {
  const [category, setCategory] = useState<CategoryFilter>("todo");
  const [sort, setSort] = useState<SortId>("destacados");
  const [filters, setFilters] = useState<string[]>([]);

  const activeTests = FILTERS.filter((filter) => filters.includes(filter.id));
  const matching = PRODUCTS.filter((product) => activeTests.every((filter) => filter.test(product)));
  const visible = matching.filter((product) => category === "todo" || product.category === category);
  const compare = SORTS.find((option) => option.id === sort)?.compare ?? SORTS[0].compare;
  const sorted = [...visible].sort(compare);
  const grouped = sort === "destacados";

  const countFor = (id: CategoryFilter) =>
    id === "todo" ? matching.length : matching.filter((product) => product.category === id).length;

  const sections = CATEGORIES.map((item) => ({
    category: item,
    products: sorted.filter((product) => product.category === item.id),
  })).filter((section) => section.products.length > 0);

  return (
    <div>
      <div className="flex flex-col gap-4 border-y border-border py-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <ToggleGroup
            type="single"
            value={category}
            onValueChange={(value) => {
              if (value) setCategory(value as CategoryFilter);
            }}
            aria-label="Categoría"
            className="-mx-4 -my-1 w-[calc(100%+2rem)] overflow-x-auto px-4 py-1 scrollbar-none sm:mx-0 sm:my-0 sm:w-auto sm:flex-wrap sm:overflow-visible sm:px-0 sm:py-0"
          >
            {[{ id: "todo" as const, label: "Todo" }, ...CATEGORIES].map((item) => (
              <ToggleGroupItem key={item.id} value={item.id} className={CATEGORY_ITEM}>
                {item.label}
                <span className="text-[0.68rem] tabular-nums opacity-55">{countFor(item.id)}</span>
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Select value={sort} onValueChange={(value) => setSort(value as SortId)}>
            <SelectTrigger aria-label="Ordenar" className="h-10! self-start rounded-full bg-background px-4 sm:self-auto">
              <span className="text-muted-foreground">Ordenar:</span>
              <SelectValue>{SORTS.find((option) => option.id === sort)?.label}</SelectValue>
            </SelectTrigger>
            <SelectContent>
              {SORTS.map((option) => (
                <SelectItem key={option.id} value={option.id}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-3 border-t border-border pt-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <span className="eyebrow hidden shrink-0 text-muted-foreground sm:inline">Filtra</span>
            <ToggleGroup
              type="multiple"
              value={filters}
              onValueChange={setFilters}
              aria-label="Filtros de dieta y alérgenos"
              className="min-w-0 flex-wrap"
            >
              {FILTERS.map((filter) => (
                <ToggleGroupItem key={filter.id} value={filter.id} className={FILTER_ITEM}>
                  {filter.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </div>
          {filters.length > 0 ? (
            <Button
              variant="ghost"
              className="h-10 self-start rounded-full px-4 text-[0.82rem] text-muted-foreground lg:self-auto"
              onClick={() => setFilters([])}
            >
              Quitar filtros
            </Button>
          ) : null}
        </div>
      </div>

      <p className="mt-5 text-sm text-muted-foreground" aria-live="polite">
        {countLabel(sorted.length)}
        {!grouped && sorted.length > 1 ? ` · ${SORTS.find((option) => option.id === sort)?.label.toLowerCase()}` : ""}
      </p>

      <div className="mt-6">
        {sorted.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-foreground/20 px-6 py-16 text-center">
            <p className="text-xl font-light tracking-tight">Ningún producto cumple todos los filtros.</p>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
              Prueba quitando alguno. Recuerda que en cada ficha puedes cambiar la proteína y la base.
            </p>
            <Button
              variant="outline"
              className="mt-6 h-10 rounded-full px-5"
              onClick={() => {
                setFilters([]);
                setCategory("todo");
              }}
            >
              Quitar filtros
            </Button>
          </div>
        ) : grouped ? (
          <div className="space-y-16">
            {sections.map(({ category: item, products }) => (
              <section key={item.id} aria-labelledby={`categoria-${item.id}`}>
                <div className="mb-6 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 id={`categoria-${item.id}`} className="text-2xl font-light tracking-tight sm:text-3xl">
                    {item.label}
                    <span className="ml-3 align-middle text-xs text-muted-foreground tabular-nums">
                      {products.length}
                    </span>
                  </h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                <div className={GRID}>
                  {products.map((product) => (
                    <ProductCard key={product.slug} product={product} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className={GRID}>
            {sorted.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

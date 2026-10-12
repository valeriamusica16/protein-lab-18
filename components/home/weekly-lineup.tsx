"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";

import { ProductArt } from "@/components/art/product-art";
import { useNow } from "@/hooks/use-now";
import { formatGrams } from "@/lib/format";
import { weekdayIndex } from "@/lib/hours";
import { PRODUCTS } from "@/lib/menu";
import { cn } from "@/lib/utils";

const SHORT_DAYS = ["LUN", "MAR", "MIÉ", "JUE", "VIE", "SÁB", "DOM"];
const LONG_DAYS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"];

const LINEUP = PRODUCTS.filter((product) => product.day).sort((a, b) => (a.day ?? 0) - (b.day ?? 0));

export function WeeklyLineup() {
  const now = useNow();
  const today = now ? weekdayIndex(now) : null;
  const todayProduct = LINEUP.find((product) => product.day === today);
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = listRef.current;
    if (!today || !list || list.scrollWidth <= list.clientWidth) return;
    const item = list.querySelector<HTMLElement>(`[data-day="${today}"]`);
    if (!item) return;
    list.scrollTo({ left: item.offsetLeft - (list.clientWidth - item.clientWidth) / 2, behavior: "instant" });
  }, [today]);

  return (
    <div id="semana" className="scroll-mt-28">
      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-1 border-b border-border pb-4">
        <p className="eyebrow text-muted-foreground">Un smoothie para cada día</p>
        <p className="eyebrow min-h-4 text-foreground" aria-live="polite">
          {today && todayProduct ? `Hoy, ${LONG_DAYS[today - 1]}: ${todayProduct.name}` : "De lunes a domingo"}
        </p>
      </div>
      <ol
        ref={listRef}
        className="relative -mx-4 flex snap-x snap-mandatory overflow-x-auto px-4 pt-8 scrollbar-none sm:mx-0 sm:grid sm:grid-cols-7 sm:gap-2 sm:overflow-visible sm:px-0 lg:gap-4"
      >
        {LINEUP.map((product) => {
          const day = product.day ?? 1;
          const isToday = day === today;
          return (
            <li key={product.slug} data-day={day} className="w-[36%] shrink-0 snap-center sm:w-auto">
              <Link
                href={`/carta/${product.slug}`}
                className="group flex flex-col items-center rounded-2xl px-1 pb-2 text-center outline-none focus-visible:ring-3 focus-visible:ring-ring/25"
              >
                <span className={cn("eyebrow transition-colors", isToday ? "text-foreground" : "text-muted-foreground")}>
                  {SHORT_DAYS[day - 1]}
                </span>
                <ProductArt
                  art={product.art}
                  label={`${product.name}, smoothie del ${LONG_DAYS[day - 1]}`}
                  className="mt-4 w-[88%] transition-transform duration-500 ease-out group-hover:-translate-y-2"
                />
                <span className="mt-5 text-[0.7rem] leading-snug font-medium tracking-[0.16em] uppercase lg:text-[0.74rem]">
                  {product.name}
                </span>
                <span className="mt-1 text-xs text-muted-foreground tabular-nums">
                  {formatGrams(product.nutrients.protein)} g proteína
                </span>
                <span
                  className={cn(
                    "mt-3 h-5 rounded-full px-2.5 text-[0.58rem] leading-5 font-medium tracking-[0.2em] uppercase",
                    isToday ? "bg-foreground text-background" : "invisible",
                  )}
                  aria-hidden="true"
                >
                  Hoy
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

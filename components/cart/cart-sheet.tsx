"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { ArrowRight, Bike, Minus, Plus, Store, Trash2 } from "lucide-react";

import { FramedProductArt, SmoothieCup } from "@/components/art/product-art";
import { WhatsAppIcon } from "@/components/brand/icons";
import { summarizeCart, useCart } from "@/components/cart/cart-provider";
import { clearCart, setLineQuantity, useCartLines } from "@/components/cart/cart-store";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { useNow } from "@/hooks/use-now";
import { formatGrams, formatKcal, formatPrice } from "@/lib/format";
import { isSaturdayHappyHour } from "@/lib/hours";
import { getProduct } from "@/lib/menu";
import { buildOrderMessage, type DeliveryMode } from "@/lib/order";
import { whatsappUrl } from "@/lib/site";
import { cn } from "@/lib/utils";

const DELIVERY_OPTIONS = [
  { id: "pickup", label: "Recoger en el local", icon: Store },
  { id: "delivery", label: "Domicilio", icon: Bike },
] as const;

const FIELD =
  "w-full rounded-xl border border-input bg-background px-3.5 py-2.5 text-sm outline-none placeholder:text-muted-foreground/70 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/25";

function EmptyCart() {
  const berry = getProduct("berry-moon");
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-8 pb-10 text-center">
      <div className="grid size-40 place-items-center rounded-full bg-studio">
        {berry?.art.kind === "smoothie" ? (
          <SmoothieCup liquid={berry.art.liquid} speckle={berry.art.speckle} className="w-24" />
        ) : null}
      </div>
      <p className="mt-7 text-xl font-light tracking-tight">Tu pedido está vacío</p>
      <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">
        Añade productos desde la carta y aquí verás cuánta proteína y energía suma todo.
      </p>
      <SheetClose asChild>
        <Button asChild size="lg" className="mt-7 h-11 rounded-full px-6">
          <Link href="/#carta">
            Ver la carta
            <ArrowRight />
          </Link>
        </Button>
      </SheetClose>
    </div>
  );
}

export function CartSheet() {
  const { isOpen, setOpen } = useCart();
  const lines = useCartLines();
  const summary = summarizeCart(lines);
  const now = useNow();
  const happyHour = now ? isSaturdayHappyHour(now) : false;
  const [delivery, setDelivery] = useState<DeliveryMode>("pickup");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [notes, setNotes] = useState("");
  const fieldId = useId();

  const discount = happyHour ? Math.round(summary.subtotal * 0.1) : 0;
  const total = summary.subtotal - discount;
  const message = buildOrderMessage({
    lines: summary.items.map((item) => ({
      name: item.product.name,
      quantity: item.line.quantity,
      total: item.total,
      changes: item.changes,
    })),
    protein: summary.protein,
    kcal: summary.kcal,
    subtotal: summary.subtotal,
    discount,
    total,
    delivery,
    name: name.trim(),
    address: address.trim(),
    notes: notes.trim(),
  });

  return (
    <Sheet open={isOpen} onOpenChange={setOpen}>
      <SheetContent closeLabel="Cerrar pedido" className="sm:max-w-[27rem]">
        <div className="border-b border-border px-6 pt-6 pb-5">
          <p className="eyebrow text-muted-foreground">Tu pedido</p>
          <SheetTitle className="mt-2 text-2xl font-light tracking-tight">
            {summary.count === 0
              ? "Aún no hay nada"
              : `${summary.count} ${summary.count === 1 ? "producto" : "productos"}`}
          </SheetTitle>
          <SheetDescription className="mt-1">
            Revisa proteína, energía y total antes de enviarlo.
          </SheetDescription>
        </div>

        {summary.items.length === 0 ? (
          <EmptyCart />
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-6 py-5">
              <ul className="space-y-3">
                {summary.items.map(({ line, product, nutrients, kcal, total: lineTotal, changes }) => (
                  <li key={line.key} className="flex gap-3 rounded-2xl border border-border p-3">
                    <Link
                      href={`/carta/${product.slug}`}
                      onClick={() => setOpen(false)}
                      className="relative size-16 shrink-0 overflow-hidden rounded-xl bg-studio outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
                      aria-label={`Ver la ficha de ${product.name}`}
                    >
                      <FramedProductArt art={product.art} frame="thumb" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-[0.8rem] font-medium tracking-[0.12em] uppercase">
                            {product.name}
                          </p>
                          {changes.length > 0 ? (
                            <p className="mt-0.5 line-clamp-2 text-xs text-muted-foreground">{changes.join(" · ")}</p>
                          ) : null}
                        </div>
                        <p className="shrink-0 text-sm font-medium tabular-nums">{formatPrice(lineTotal)}</p>
                      </div>
                      <div className="mt-2 flex items-center justify-between gap-3">
                        <p className="text-xs text-muted-foreground tabular-nums">
                          {formatGrams(nutrients.protein)} g proteína · {kcal} kcal
                        </p>
                        <div className="flex items-center rounded-full border border-border">
                          <button
                            type="button"
                            onClick={() => setLineQuantity(line.key, line.quantity - 1)}
                            className="grid size-7 place-items-center rounded-full text-foreground/70 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30"
                            aria-label={
                              line.quantity === 1 ? `Quitar ${product.name}` : `Restar un ${product.name}`
                            }
                          >
                            {line.quantity === 1 ? <Trash2 className="size-3.5" /> : <Minus className="size-3.5" />}
                          </button>
                          <span className="min-w-5 text-center text-xs font-medium tabular-nums" aria-live="polite">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => setLineQuantity(line.key, line.quantity + 1)}
                            className="grid size-7 place-items-center rounded-full text-foreground/70 transition-colors outline-none hover:text-foreground focus-visible:ring-3 focus-visible:ring-ring/30"
                            aria-label={`Sumar un ${product.name}`}
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-3 flex justify-end">
                <button
                  type="button"
                  onClick={clearCart}
                  className="text-xs text-muted-foreground underline decoration-foreground/20 underline-offset-4 transition-colors hover:text-foreground"
                >
                  Vaciar pedido
                </button>
              </div>

              <fieldset className="mt-6">
                <legend className="eyebrow text-muted-foreground">Entrega</legend>
                <div className="mt-3 grid grid-cols-2 gap-2" role="radiogroup" aria-label="Tipo de entrega">
                  {DELIVERY_OPTIONS.map((option) => {
                    const active = delivery === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setDelivery(option.id)}
                        className={cn(
                          "flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-[0.82rem] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
                          active
                            ? "border-foreground bg-foreground text-background"
                            : "border-foreground/12 text-foreground/75 hover:border-foreground/40 hover:text-foreground",
                        )}
                      >
                        <option.icon className="size-4 shrink-0" strokeWidth={1.5} />
                        {option.label}
                      </button>
                    );
                  })}
                </div>
                <div className="mt-3 space-y-2.5">
                  <label htmlFor={`${fieldId}-name`} className="sr-only">
                    Tu nombre
                  </label>
                  <input
                    id={`${fieldId}-name`}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    placeholder="Tu nombre"
                    autoComplete="name"
                    className={FIELD}
                  />
                  {delivery === "delivery" ? (
                    <>
                      <label htmlFor={`${fieldId}-address`} className="sr-only">
                        Dirección de entrega
                      </label>
                      <input
                        id={`${fieldId}-address`}
                        value={address}
                        onChange={(event) => setAddress(event.target.value)}
                        placeholder="Dirección de entrega"
                        autoComplete="street-address"
                        className={FIELD}
                      />
                    </>
                  ) : null}
                  <label htmlFor={`${fieldId}-notes`} className="sr-only">
                    Notas para el lab
                  </label>
                  <textarea
                    id={`${fieldId}-notes`}
                    value={notes}
                    onChange={(event) => setNotes(event.target.value)}
                    placeholder="Notas (opcional): sin hielo, alergia al maní…"
                    rows={2}
                    className={cn(FIELD, "resize-none")}
                  />
                </div>
              </fieldset>
            </div>

            <div className="border-t border-border bg-paper px-6 pt-4 pb-6">
              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between gap-4 text-muted-foreground">
                  <dt>Proteína del pedido</dt>
                  <dd className="font-medium text-foreground tabular-nums">{formatGrams(summary.protein)} g</dd>
                </div>
                <div className="flex justify-between gap-4 text-muted-foreground">
                  <dt>Energía</dt>
                  <dd className="tabular-nums">{formatKcal(summary.kcal)} kcal</dd>
                </div>
                {discount > 0 ? (
                  <div className="flex justify-between gap-4 text-muted-foreground">
                    <dt>Saturday Happy Hour · 10 %</dt>
                    <dd className="tabular-nums">−{formatPrice(discount)}</dd>
                  </div>
                ) : null}
                <div className="flex items-baseline justify-between gap-4 border-t border-dashed border-foreground/20 pt-2.5">
                  <dt className="font-medium">Total</dt>
                  <dd className="text-2xl font-light tracking-tight tabular-nums">{formatPrice(total)}</dd>
                </div>
              </dl>
              <Button asChild size="lg" className="mt-4 h-12 w-full rounded-full text-[0.95rem]">
                <a href={whatsappUrl(message)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-[1.1rem]" />
                  Enviar por WhatsApp
                </a>
              </Button>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                Se abre WhatsApp con el pedido listo para enviar. Carta y precios de ejemplo.
              </p>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

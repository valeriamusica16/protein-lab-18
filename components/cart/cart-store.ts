"use client";

import { useSyncExternalStore } from "react";

import { getProduct } from "@/lib/menu";
import { configKey, normalizeConfig, type ProductConfig } from "@/lib/nutrition";

export type CartLine = {
  key: string;
  slug: string;
  quantity: number;
  config: ProductConfig;
};

const STORAGE_KEY = "protein-lab:pedido";
const MAX_QUANTITY = 20;
const EMPTY: CartLine[] = [];
const listeners = new Set<() => void>();
let lines: CartLine[] | null = null;

function clampQuantity(quantity: number) {
  return Math.min(MAX_QUANTITY, Math.max(1, Math.round(quantity)));
}

function sanitize(value: unknown): CartLine[] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((entry) => {
    if (!entry || typeof entry !== "object") return [];
    const { slug, quantity, config } = entry as Partial<CartLine>;
    const product = typeof slug === "string" ? getProduct(slug) : undefined;
    if (!product || typeof quantity !== "number") return [];
    const normalized = normalizeConfig(product, config ?? {});
    return [{ key: configKey(product.slug, normalized), slug: product.slug, quantity: clampQuantity(quantity), config: normalized }];
  });
}

function read() {
  if (lines) return lines;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    lines = raw ? sanitize(JSON.parse(raw)) : [];
  } catch {
    lines = [];
  }
  return lines;
}

function write(next: CartLine[]) {
  lines = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {}
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY) return;
    lines = null;
    listener();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function useCartLines() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function addToCart(slug: string, config: ProductConfig, quantity = 1) {
  const product = getProduct(slug);
  if (!product) return;
  const normalized = normalizeConfig(product, config);
  const key = configKey(slug, normalized);
  const current = read();
  const existing = current.find((line) => line.key === key);
  write(
    existing
      ? current.map((line) => (line.key === key ? { ...line, quantity: clampQuantity(line.quantity + quantity) } : line))
      : [...current, { key, slug, quantity: clampQuantity(quantity), config: normalized }],
  );
}

export function setLineQuantity(key: string, quantity: number) {
  const current = read();
  write(
    quantity <= 0
      ? current.filter((line) => line.key !== key)
      : current.map((line) => (line.key === key ? { ...line, quantity: clampQuantity(quantity) } : line)),
  );
}

export function clearCart() {
  write([]);
}

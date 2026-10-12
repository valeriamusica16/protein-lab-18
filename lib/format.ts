function groupThousands(value: number) {
  return Math.round(value)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

export function formatPrice(value: number) {
  return `$\u00a0${groupThousands(value)}`;
}

export function roundTenth(value: number) {
  return Math.round(value * 10) / 10;
}

export function formatGrams(value: number) {
  return roundTenth(value).toString().replace(".", ",");
}

export function formatKcal(value: number) {
  return groupThousands(value);
}

export function formatPercent(value: number) {
  return `${Math.round(value)}\u00a0%`;
}

export function joinList(items: readonly string[]) {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} y ${items[items.length - 1]}`;
}

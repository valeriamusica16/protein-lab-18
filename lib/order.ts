import { formatGrams, formatKcal, formatPrice } from "@/lib/format";

export type DeliveryMode = "pickup" | "delivery";

export type OrderLineSummary = {
  name: string;
  quantity: number;
  total: number;
  changes: string[];
};

export type OrderDetails = {
  lines: OrderLineSummary[];
  protein: number;
  kcal: number;
  subtotal: number;
  discount: number;
  total: number;
  delivery: DeliveryMode;
  name: string;
  address: string;
  notes: string;
};

export function buildOrderMessage(order: OrderDetails) {
  const lines = order.lines.map((line, index) => {
    const head = `${index + 1}. ${line.quantity}× ${line.name.toUpperCase()} — ${formatPrice(line.total)}`;
    return line.changes.length > 0 ? `${head}\n    · ${line.changes.join(" · ")}` : head;
  });

  const parts = [
    "¡Hola, Protein Lab! Quiero hacer este pedido:",
    "",
    ...lines,
    "",
    `Proteína del pedido: ${formatGrams(order.protein)} g`,
    `Energía: ${formatKcal(order.kcal)} kcal`,
  ];

  if (order.discount > 0) {
    parts.push(
      `Subtotal: ${formatPrice(order.subtotal)}`,
      `Saturday Happy Hour (10 %): −${formatPrice(order.discount)}`,
    );
  }

  parts.push(`Total: ${formatPrice(order.total)}`, "");
  parts.push(
    order.delivery === "pickup"
      ? "Entrega: recojo en el local"
      : `Entrega: domicilio${order.address ? ` a ${order.address}` : ""}`,
  );
  if (order.name) parts.push(`Nombre: ${order.name}`);
  if (order.notes) parts.push(`Notas: ${order.notes}`);

  return parts.join("\n");
}

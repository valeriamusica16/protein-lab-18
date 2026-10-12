export const SITE = {
  name: "Protein Lab",
  tagline: "Nutrición que se siente.",
  description:
    "Smoothies, café y waffles de proteína en Envigado con proteína, ingredientes, macros y alérgenos a la vista. Conoce lo que eliges, disfruta lo que te nutre.",
  instagramHandle: "@protein_lab18",
  instagramUrl: "https://www.instagram.com/protein_lab18/",
  address: "Carrera 27 # 23 Sur - 247",
  city: "Envigado, Medellín",
  town: "Envigado",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Carrera%2027%20%2323%20Sur%20247%2C%20Envigado%2C%20Antioquia",
  whatsappNumber: "",
  timeZone: "America/Bogota",
} as const;

export const NAV_LINKS = [
  { href: "/#concepto", label: "Concepto" },
  { href: "/#carta", label: "Carta" },
  { href: "/#qr", label: "QR" },
  { href: "/#pedidos", label: "Pedidos" },
  { href: "/#ubicacion", label: "Ubicación" },
] as const;

export function whatsappUrl(message: string) {
  const text = encodeURIComponent(message);
  return SITE.whatsappNumber
    ? `https://wa.me/${SITE.whatsappNumber}?text=${text}`
    : `https://wa.me/?text=${text}`;
}

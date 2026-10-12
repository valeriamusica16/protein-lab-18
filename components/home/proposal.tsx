import Link from "next/link";
import { ArrowRight, Info, ListChecks, Palette, QrCode, Settings2, ShoppingBag, Stethoscope } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";

const DELIVERABLES = [
  {
    icon: Palette,
    title: "Identidad visual aplicada",
    text: "El blanco, el negro y la tipografía de su Instagram, con cada producto ilustrado en sus vasos con logo y pitillo negro.",
  },
  {
    icon: ListChecks,
    title: "Carta explorable",
    text: "Cada producto con proteína, macros, ingredientes, alérgenos e información nutricional por porción.",
  },
  {
    icon: QrCode,
    title: "QR para local y packaging",
    text: "Un código por producto que abre su ficha en el celular, listo para imprimir en vasos, stickers o mostrador.",
  },
  {
    icon: ShoppingBag,
    title: "Pedidos",
    text: "Hoy por WhatsApp con el detalle completo. Si lo prefieren, tienda en WooCommerce con pago en línea.",
  },
  {
    icon: Settings2,
    title: "Autoadministrable",
    text: "Precios, productos, fichas y horarios editables desde WordPress, sin depender de nadie para cada cambio.",
  },
  {
    icon: Stethoscope,
    title: "Criterio de nutrición funcional",
    text: "Fichas revisadas por una nutricionista funcional, con un enfoque de libertad para elegir y no de restricción.",
  },
];

const NEXT_STEPS = [
  "Revisamos juntos esta muestra y la ajustamos a su identidad.",
  "Cargamos la carta real con recetas y gramajes de cada producto.",
  "Calculamos y revisamos cada ficha nutricional y sus alérgenos.",
  "Publicamos la web y entregamos los QR listos para imprimir.",
];

export function Proposal() {
  return (
    <section id="propuesta" className="border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <SectionHeading
          number="07"
          label="Propuesta para Protein Lab"
          title="Así se vería su web."
          accent="Y esto es lo que incluye."
          lead="Esta muestra es una propuesta visual sin compromiso. La idea es simple: que cada cliente conozca lo que elige antes de pedirlo, en la barra o desde su casa."
        />

        <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
          {DELIVERABLES.map((item) => (
            <li key={item.title} className="border-t border-foreground/15 pt-6">
              <span className="grid size-11 place-items-center rounded-full border border-foreground/15">
                <item.icon className="size-[1.1rem]" strokeWidth={1.5} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-sm font-semibold tracking-[0.14em] uppercase">{item.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">{item.text}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
          <div className="rounded-2xl border border-border bg-paper p-6 sm:p-8">
            <p className="eyebrow text-muted-foreground">Cómo seguiríamos</p>
            <ol className="mt-6 grid gap-6 sm:grid-cols-2">
              {NEXT_STEPS.map((step, index) => (
                <li key={step} className="flex gap-4">
                  <span className="text-3xl leading-none font-extralight text-foreground/30 tabular-nums">
                    {index + 1}
                  </span>
                  <p className="text-sm leading-relaxed text-foreground/80">{step}</p>
                </li>
              ))}
            </ol>
            <Button
              asChild
              size="lg"
              className="mt-8 h-auto min-h-11 max-w-full rounded-full px-6 py-2.5 whitespace-normal"
            >
              <Link href="/carta/berry-moon">
                Ver la experiencia de producto
                <ArrowRight />
              </Link>
            </Button>
          </div>
          <aside className="flex flex-col gap-3 rounded-2xl border border-dashed border-foreground/20 p-6 sm:p-8">
            <p className="flex items-center gap-2 text-sm font-semibold tracking-[0.12em] uppercase">
              <Info className="size-4" strokeWidth={1.5} aria-hidden="true" />
              Sobre esta muestra
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              Los productos, precios, horarios y valores nutricionales son ilustrativos y solo muestran la experiencia.
              La carta se inspira en lo que Protein Lab publica en Instagram: los smoothies de la semana, el café
              proteico y los waffles.
            </p>
            <p className="text-sm leading-relaxed text-muted-foreground">
              La dirección es la de su perfil de Instagram. Las marcas de proteína y el Saturday Happy Hour se
              confirman antes de publicar.
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";
import { ArrowRight, CheckCheck, ShoppingBag } from "lucide-react";

import { OpenCartButton } from "@/components/cart/cart-buttons";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { formatGrams, formatKcal, formatPrice } from "@/lib/format";
import { BOOSTERS, FEATURED_SLUG, PROTEINS, PRODUCTS, getProduct } from "@/lib/menu";
import { changesFor, defaultConfig, kcalOf, nutrientsFor, priceFor } from "@/lib/nutrition";

const DEMO_PRODUCT = getProduct(FEATURED_SLUG) ?? PRODUCTS[0];
const DEMO_CONFIG = { ...defaultConfig(DEMO_PRODUCT), protein: "iso100", boosters: ["colageno"] };
const DEMO_QUANTITY = 2;
const DEMO_PROTEIN = PROTEINS.find((option) => option.id === DEMO_CONFIG.protein);
const DEMO_BOOSTER = BOOSTERS.find((option) => option.id === "colageno");

function StepCard({
  index,
  title,
  text,
  children,
}: {
  index: number;
  title: string;
  text: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex flex-col rounded-2xl border border-border bg-background p-6">
      <div className="flex items-baseline justify-between">
        <span className="text-5xl leading-none font-extralight tracking-tight text-foreground/25 tabular-nums">
          0{index}
        </span>
        <span className="eyebrow text-[0.6rem] text-muted-foreground">Paso {index} de 3</span>
      </div>
      <h3 className="mt-6 text-sm font-semibold tracking-[0.14em] uppercase">{title}</h3>
      <p className="mt-2 leading-relaxed text-muted-foreground">{text}</p>
      <div className="mt-auto pt-6">
        <div className="rounded-2xl bg-studio p-3">{children}</div>
      </div>
    </li>
  );
}

export function Orders() {
  const nutrients = nutrientsFor(DEMO_PRODUCT, DEMO_CONFIG);
  const lineTotal = priceFor(DEMO_PRODUCT, DEMO_CONFIG) * DEMO_QUANTITY;
  const changes = changesFor(DEMO_PRODUCT, DEMO_CONFIG);

  return (
    <section id="pedidos" className="border-y border-border bg-paper">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            number="05"
            label="Pedidos"
            title="Pídelo a tu manera."
            accent="Sabiendo lo que lleva."
            lead="Arma el pedido desde la carta con tus cambios y boosters, revisa cuánta proteína suma y envíalo por WhatsApp."
          />
          <div className="flex shrink-0 flex-wrap gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-7">
              <Link href="/#carta">
                Armar mi pedido
                <ArrowRight />
              </Link>
            </Button>
            <OpenCartButton size="lg" variant="outline" className="h-12 rounded-full px-7">
              <ShoppingBag />
              Ver mi pedido
            </OpenCartButton>
          </div>
        </div>

        <ol className="mt-14 grid gap-5 md:grid-cols-3">
          <StepCard
            index={1}
            title="Elige y personaliza"
            text="Cambia la proteína, la base o el dulzor y suma boosters. Cada cambio actualiza proteína, calorías y precio."
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-3 rounded-xl border border-border bg-background px-3 py-2 text-sm">
                <span className="text-muted-foreground">Proteína</span>
                <span className="truncate font-medium">{DEMO_PROTEIN?.label}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-foreground px-3 py-2 text-sm text-background">
                <span>+ {DEMO_BOOSTER?.label}</span>
                <span className="text-xs opacity-70">{DEMO_BOOSTER?.detail}</span>
              </div>
              <p className="pt-1 text-right text-2xl font-light tracking-tight tabular-nums">
                {formatGrams(nutrients.protein)} g <span className="text-sm text-muted-foreground">proteína</span>
              </p>
            </div>
          </StepCard>

          <StepCard
            index={2}
            title="Revisa tu pedido"
            text="Además del total a pagar, ves cuánta proteína y energía suma todo lo que pediste."
          >
            <div className="rounded-xl border border-border bg-background p-3 text-xs">
              <div className="flex justify-between gap-3 font-medium">
                <span className="tracking-[0.1em] uppercase">
                  {DEMO_QUANTITY}× {DEMO_PRODUCT.name}
                </span>
                <span className="tabular-nums">{formatPrice(lineTotal)}</span>
              </div>
              <div className="mt-1 text-muted-foreground">· {changes.join(" · ")}</div>
              <div className="my-2 border-t border-dashed border-foreground/20" />
              <div className="flex justify-between font-medium">
                <span>Proteína del pedido</span>
                <span className="tabular-nums">{formatGrams(nutrients.protein * DEMO_QUANTITY)} g</span>
              </div>
              <div className="flex justify-between text-muted-foreground">
                <span>Energía</span>
                <span className="tabular-nums">{formatKcal(kcalOf(nutrients) * DEMO_QUANTITY)} kcal</span>
              </div>
            </div>
          </StepCard>

          <StepCard
            index={3}
            title="Envíalo por WhatsApp"
            text="El mensaje sale listo con cada detalle. Recoges en el local o coordinamos el domicilio."
          >
            <div className="space-y-2">
              <div className="ml-auto w-[88%] rounded-2xl rounded-br-sm bg-[#e2f5d8] p-3 text-xs leading-relaxed text-foreground">
                ¡Hola, Protein Lab! Quiero hacer este pedido:
                <br />
                1. {DEMO_QUANTITY}× {DEMO_PRODUCT.name.toUpperCase()}…
                <span className="mt-1 flex items-center justify-end gap-1 text-[0.6rem] text-foreground/45">
                  9:41
                  <CheckCheck className="size-3 text-sky-600" aria-hidden="true" />
                </span>
              </div>
              <div className="w-[70%] rounded-2xl rounded-bl-sm border border-border bg-background p-3 text-xs text-foreground">
                ¡Listo! Te lo tenemos en 10 minutos.
              </div>
            </div>
          </StepCard>
        </ol>

        <div className="mt-5 grid overflow-hidden rounded-2xl border border-foreground/15 bg-background md:grid-cols-[auto_1fr_auto] md:items-center">
          <div className="border-b border-foreground/10 p-6 md:border-r md:border-b-0 md:p-8">
            <p className="eyebrow text-[0.6rem] text-muted-foreground">Protein Lab</p>
            <p className="mt-3 text-2xl leading-[1.08] font-semibold tracking-[0.06em] uppercase sm:text-3xl">
              Saturday
              <br />
              Happy Hour
            </p>
            <p className="eyebrow mt-3 text-muted-foreground">Post workout</p>
          </div>
          <p className="px-6 pt-6 leading-relaxed text-pretty text-muted-foreground md:p-8">
            Los sábados, después de entrenar, tu pedido tiene 10 % de descuento.{" "}
            <span className="text-foreground">Entrena, recupera, repite.</span>
          </p>
          <p className="px-6 pt-2 pb-6 text-6xl leading-none font-light tracking-tight tabular-nums md:p-8 md:text-7xl">
            10&nbsp;%
          </p>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from "react";
import Link from "next/link";
import { ArrowRight, Check, Pause, Play, Plus } from "lucide-react";

import { ProductArt } from "@/components/art/product-art";
import { AllergenPills } from "@/components/product/allergen-chips";
import { MACROS, MacroTrack } from "@/components/product/macro-bar";
import { ProteinBreakdown } from "@/components/product/protein-breakdown";
import { SectionHeading } from "@/components/site/section-heading";
import { usePrefersReducedMotion } from "@/hooks/use-browser";
import { formatGrams, formatPercent, formatPrice, joinList } from "@/lib/format";
import { ALLERGEN_LABEL, FEATURED_SLUG, OPTION_GROUPS, PRODUCTS, getCategory, getProduct, type Option, type Product } from "@/lib/menu";
import {
  allergensFor,
  availableBoosters,
  availableOptions,
  claimsFor,
  customizableGroups,
  defaultConfig,
  energyShares,
  hasNoAddedSugar,
  ingredientsFor,
  kcalOf,
  nutrientsFor,
  priceFor,
  proteinSourcesFor,
  tracesFor,
  type ProductConfig,
} from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const STEP_DURATION = 3800;

const STEPS = [
  { id: "proteina", tab: "Proteína" },
  { id: "ingredientes", tab: "Ingredientes" },
  { id: "macros", tab: "Macros" },
  { id: "alergenos", tab: "Alérgenos" },
  { id: "contiene", tab: "Qué contiene" },
  { id: "personaliza", tab: "Personaliza" },
  { id: "booster", tab: "Booster" },
] as const;

type StepId = (typeof STEPS)[number]["id"];

const FEATURED = getProduct(FEATURED_SLUG) ?? PRODUCTS[0];

type PanelProps = {
  product: Product;
  config: ProductConfig;
  onChange: (config: ProductConfig) => void;
};

function phraseFor(id: StepId, protein: number) {
  const phrases: Record<StepId, string> = {
    proteina: `${formatGrams(protein)} g de proteína`,
    ingredientes: "ingredientes",
    macros: "macros",
    alergenos: "alérgenos",
    contiene: "qué contiene",
    personaliza: "personalizaciones",
    booster: "añadir booster",
  };
  return phrases[id];
}

function ProteinPanel({ product, config }: PanelProps) {
  const nutrients = nutrientsFor(product, config);
  return (
    <div className="grid gap-4 @sm:grid-cols-[auto_1fr] @sm:items-center @sm:gap-7">
      <p className="leading-none">
        <span className="text-6xl font-light tracking-tight tabular-nums">{formatGrams(nutrients.protein)}</span>
        <span className="ml-1 text-xl">g</span>
        <span className="mt-2 block text-xs text-muted-foreground">de proteína por vaso</span>
      </p>
      <ProteinBreakdown sources={proteinSourcesFor(product, config)} total={nutrients.protein} />
    </div>
  );
}

function IngredientsPanel({ product, config }: PanelProps) {
  return (
    <div>
      <ul className="grid grid-cols-1 gap-x-5 gap-y-1.5 text-xs @sm:grid-cols-2">
        {ingredientsFor(product, config).map((item) => (
          <li key={item.name} className="flex items-baseline gap-2 border-b border-dashed border-foreground/10 pb-1.5">
            <span className="truncate">{item.name}</span>
            {item.detail ? (
              <span className="ml-auto shrink-0 text-muted-foreground tabular-nums">{item.detail}</span>
            ) : null}
          </li>
        ))}
      </ul>
      <p className="mt-3 text-xs text-muted-foreground">Fruta real, sin pulpas ni jarabes: cada ingrediente con su gramaje.</p>
    </div>
  );
}

function MacrosPanel({ product, config }: PanelProps) {
  const nutrients = nutrientsFor(product, config);
  const shares = energyShares(nutrients);
  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {MACROS.map((macro) => (
          <div key={macro.key} className="min-w-0 rounded-xl bg-background px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-[0.68rem] text-muted-foreground">
              <span className={cn("size-2 shrink-0 rounded-full", macro.color)} aria-hidden="true" />
              <span className="truncate">{macro.label}</span>
            </p>
            <p className="mt-2 text-2xl leading-none font-light tabular-nums">
              {formatGrams(nutrients[macro.key])}
              <span className="ml-0.5 text-sm">g</span>
            </p>
            <p className="mt-1 text-[0.65rem] text-muted-foreground tabular-nums">
              {formatPercent(shares[macro.key])} de la energía
            </p>
          </div>
        ))}
      </div>
      <MacroTrack nutrients={nutrients} className="mt-3" />
      <p className="mt-2 text-xs text-muted-foreground">
        <span className="font-medium text-foreground tabular-nums">{kcalOf(nutrients)} kcal</span> por vaso.
      </p>
    </div>
  );
}

function AllergensPanel({ product, config }: PanelProps) {
  const allergens = allergensFor(product, config);
  const traces = tracesFor(allergens);
  return (
    <div>
      <p className="eyebrow text-[0.6rem] text-muted-foreground">Contiene</p>
      <AllergenPills
        allergens={allergens}
        className="mt-2"
        pillClassName="bg-background px-3 py-1.5 text-[0.8rem]"
        iconClassName="size-4"
      />
      {traces.length > 0 ? (
        <>
          <p className="eyebrow mt-4 text-[0.6rem] text-muted-foreground">Puede tener trazas de</p>
          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            {joinList(traces.map((allergen, index) => (index === 0 ? ALLERGEN_LABEL[allergen] : ALLERGEN_LABEL[allergen].toLowerCase())))}
            , porque todo se prepara en la misma barra.
          </p>
        </>
      ) : null}
    </div>
  );
}

function ClaimsPanel({ product, config }: PanelProps) {
  return (
    <ul className="grid grid-cols-2 gap-2">
      {claimsFor(product, config)
        .slice(0, 4)
        .map((claim) => (
          <li key={claim.id} className="flex items-start gap-2 rounded-xl bg-background px-3 py-2.5">
            <span className="mt-0.5 grid size-4 shrink-0 place-items-center rounded-full bg-foreground text-background">
              <Check className="size-2.5" strokeWidth={3} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-medium">{claim.label}</span>
              <span className="mt-0.5 block text-[0.68rem] leading-snug text-muted-foreground">{claim.detail}</span>
            </span>
          </li>
        ))}
    </ul>
  );
}

function CustomizePanel({ product, config, onChange }: PanelProps) {
  return (
    <div className="space-y-2.5">
      {customizableGroups(product).map((group) => (
        <div key={group} className="flex items-center gap-3">
          <p className="eyebrow w-16 shrink-0 text-[0.55rem] text-muted-foreground">{OPTION_GROUPS[group].title}</p>
          <div
            className="-my-1 flex min-w-0 gap-1.5 overflow-x-auto py-1 scrollbar-none"
            role="group"
            aria-label={OPTION_GROUPS[group].title}
          >
            {availableOptions(product, group).map((option) => {
              const active = config[group] === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onChange({ ...config, [group]: option.id })}
                  className={cn(
                    "shrink-0 rounded-full border px-2.5 py-1 text-[0.7rem] font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/25",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/12 bg-background text-foreground/70 hover:text-foreground",
                  )}
                >
                  {option.short}
                  {option.price > 0 ? <span className="ml-1 opacity-60">+{formatPrice(option.price)}</span> : null}
                </button>
              );
            })}
          </div>
        </div>
      ))}
      <p className="pt-1 text-xs text-muted-foreground">Prueba: cada cambio recalcula proteína, calorías y precio.</p>
    </div>
  );
}

function boosterEffect(booster: Option) {
  return booster.nutrients.protein >= 1 ? `+${formatGrams(booster.nutrients.protein)} g proteína` : booster.detail;
}

function BoosterPanel({ product, config, onChange }: PanelProps) {
  const nutrients = nutrientsFor(product, config);
  return (
    <div>
      <ul className="grid grid-cols-2 gap-1.5">
        {availableBoosters(product)
          .slice(0, 4)
          .map((booster) => {
            const active = config.boosters.includes(booster.id);
            return (
              <li key={booster.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() =>
                    onChange({
                      ...config,
                      boosters: active
                        ? config.boosters.filter((id) => id !== booster.id)
                        : [...config.boosters, booster.id],
                    })
                  }
                  className={cn(
                    "flex w-full items-center gap-2 rounded-xl border px-2.5 py-2 text-left transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/25",
                    active
                      ? "border-foreground bg-foreground text-background"
                      : "border-foreground/12 bg-background hover:border-foreground/30",
                  )}
                >
                  <span
                    className={cn(
                      "grid size-5 shrink-0 place-items-center rounded-full",
                      active ? "bg-background text-foreground" : "bg-muted",
                    )}
                  >
                    {active ? <Check className="size-3" /> : <Plus className="size-3" />}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-medium">{booster.short}</span>
                    <span className={cn("block truncate text-[0.65rem]", active ? "text-background/65" : "text-muted-foreground")}>
                      {boosterEffect(booster)} · +{formatPrice(booster.price)}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
      </ul>
      <p className="mt-2.5 text-xs text-muted-foreground">
        Tu vaso queda en{" "}
        <span className="font-medium text-foreground tabular-nums">
          {formatGrams(nutrients.protein)} g de proteína · {kcalOf(nutrients)} kcal
        </span>
        .
      </p>
    </div>
  );
}

const PANELS: Record<StepId, (props: PanelProps) => React.ReactNode> = {
  proteina: ProteinPanel,
  ingredientes: IngredientsPanel,
  macros: MacrosPanel,
  alergenos: AllergensPanel,
  contiene: ClaimsPanel,
  personaliza: CustomizePanel,
  booster: BoosterPanel,
};

export function KnowYourProtein() {
  const product = FEATURED;
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [inView, setInView] = useState(false);
  const [config, setConfig] = useState<ProductConfig>(() => defaultConfig(product));
  const reducedMotion = usePrefersReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const tablistRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const running = playing && inView && !reducedMotion;

  const nutrients = nutrientsFor(product, config);
  const current = STEPS[step];
  const Panel = PANELS[current.id];

  useEffect(() => {
    const card = cardRef.current;
    if (!card) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.35 });
    observer.observe(card);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const tablist = tablistRef.current;
    const tab = tabRefs.current[step];
    if (!tablist || !tab) return;
    const left = tab.offsetLeft - tablist.clientWidth / 2 + tab.clientWidth / 2;
    tablist.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [step]);

  const select = (index: number) => {
    setStep(index);
    setPlaying(false);
  };

  const updateConfig = (next: ProductConfig) => {
    setConfig(next);
    setPlaying(false);
  };

  const onTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const moves: Record<string, number> = {
      ArrowRight: (step + 1) % STEPS.length,
      ArrowLeft: (step - 1 + STEPS.length) % STEPS.length,
      Home: 0,
      End: STEPS.length - 1,
    };
    const next = moves[event.key];
    if (next === undefined) return;
    event.preventDefault();
    select(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="know-your-protein" className="border-y border-border bg-paper">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-center lg:gap-16 lg:px-8 lg:py-32">
        <div>
          <SectionHeading
            number="02"
            label="Know your protein"
            title="35 gramos"
            accent="y todo lo demás."
            lead="Así se lee una ficha en el lab. Toca cada paso para ver qué hay detrás del Berry Moon, o deja que se recorra sola."
          />
          <p className="mt-10 text-xl leading-[1.9] font-light text-pretty sm:text-[1.55rem] sm:leading-[1.8]">
            <span className="font-medium tracking-[0.08em] uppercase">{product.name}</span>{" "}
            <span className="text-foreground/30">—</span>{" "}
            {STEPS.map((item, index) => (
              <span key={item.id}>
                {index > 0 ? (
                  <>
                    {" "}
                    <span className="text-foreground/30" aria-hidden="true">
                      →
                    </span>{" "}
                  </>
                ) : null}
                <button
                  type="button"
                  aria-controls="tour-panel"
                  aria-pressed={index === step}
                  onClick={() => select(index)}
                  className={cn(
                    "rounded-sm underline decoration-1 underline-offset-[0.3em] transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/25",
                    index === step
                      ? "text-foreground decoration-foreground/50"
                      : "text-foreground/40 decoration-transparent hover:text-foreground/75",
                  )}
                >
                  {phraseFor(item.id, nutrients.protein)}
                </button>
              </span>
            ))}
          </p>
        </div>

        <div
          ref={cardRef}
          className="relative mx-auto w-full max-w-xl overflow-hidden rounded-[1.75rem] border border-border bg-card shadow-[0_40px_80px_-56px_rgb(0_0_0/0.35)] lg:max-w-none"
        >
          <div className="relative h-64 overflow-hidden bg-studio sm:h-72">
            <div className="absolute inset-x-5 top-5 z-10 flex items-start justify-between">
              <span className="eyebrow text-[0.6rem] text-foreground/55">
                {product.code} · {getCategory(product.category).kind}
              </span>
              {product.badge ? (
                <span className="rounded-full bg-foreground px-2.5 py-1 text-[0.58rem] font-medium tracking-[0.2em] text-background uppercase">
                  {product.badge}
                </span>
              ) : null}
            </div>
            <ProductArt
              art={product.art}
              label={`Ilustración de ${product.name}`}
              className="absolute -bottom-3 left-1/2 w-40 -translate-x-1/2 animate-float sm:w-44"
            />
            <div className="absolute top-20 left-5 animate-float rounded-2xl bg-background px-4 py-3 shadow-[0_16px_32px_-18px_rgb(0_0_0/0.3)] [--float-rotate:-3deg] [animation-delay:-2s] sm:left-9">
              <p className="text-3xl leading-none font-light tabular-nums">
                {formatGrams(nutrients.protein)}
                <span className="ml-0.5 text-base">g</span>
              </p>
              <p className="eyebrow mt-1.5 text-[0.55rem] text-muted-foreground">Proteína</p>
            </div>
            <div className="absolute top-24 right-5 animate-float rounded-2xl bg-background px-4 py-3 shadow-[0_16px_32px_-18px_rgb(0_0_0/0.3)] [--float-rotate:4deg] [animation-delay:-4.5s] sm:right-9">
              <p className="text-2xl leading-none font-light tabular-nums">{kcalOf(nutrients)}</p>
              <p className="eyebrow mt-1.5 text-[0.55rem] text-muted-foreground">kcal</p>
            </div>
            {hasNoAddedSugar(product, config) ? (
              <div className="absolute right-6 bottom-6 hidden animate-float rounded-full bg-foreground px-3 py-1.5 text-[0.58rem] font-medium tracking-[0.18em] text-background uppercase [--float-rotate:-2deg] [animation-delay:-1s] sm:block">
                Sin azúcar añadido
              </div>
            ) : null}
          </div>

          <div className="p-5 sm:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-xl font-medium tracking-[0.12em] uppercase sm:text-2xl">{product.name}</h3>
              <span className="font-medium tabular-nums">{formatPrice(priceFor(product, config))}</span>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <div
                ref={tablistRef}
                role="tablist"
                aria-label={`Recorrido por la ficha de ${product.name}`}
                className="relative -ml-1 flex flex-1 gap-1 overflow-x-auto py-1 pr-12 pl-1 scrollbar-none [mask-image:linear-gradient(to_right,#000_calc(100%-3rem),transparent)]"
              >
                {STEPS.map((item, index) => {
                  const active = index === step;
                  return (
                    <button
                      key={item.id}
                      ref={(node) => {
                        tabRefs.current[index] = node;
                      }}
                      type="button"
                      role="tab"
                      id={`tour-tab-${item.id}`}
                      data-step={index}
                      aria-selected={active}
                      aria-controls="tour-panel"
                      tabIndex={active ? 0 : -1}
                      onClick={() => select(index)}
                      onKeyDown={onTabKeyDown}
                      className={cn(
                        "relative flex shrink-0 items-center gap-1.5 overflow-hidden rounded-full px-3 py-1.5 text-xs font-medium transition-colors outline-none focus-visible:ring-3 focus-visible:ring-ring/25",
                        active ? "bg-foreground text-background" : "bg-muted text-foreground/65 hover:text-foreground",
                      )}
                    >
                      <span className={cn("text-[0.6rem] tabular-nums", active ? "text-background/60" : "text-muted-foreground")}>
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      {item.tab}
                      {active ? (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-0 bottom-0 h-0.5 origin-left animate-progress bg-background/70"
                          style={
                            {
                              "--progress-duration": `${STEP_DURATION}ms`,
                              animationPlayState: running ? "running" : "paused",
                            } as CSSProperties
                          }
                          onAnimationEnd={() => setStep((value) => (value + 1) % STEPS.length)}
                        />
                      ) : null}
                    </button>
                  );
                })}
              </div>
              <button
                type="button"
                onClick={() => setPlaying((value) => !value)}
                className="grid size-8 shrink-0 place-items-center rounded-full border border-foreground/12 text-foreground/65 transition-colors hover:text-foreground"
                aria-label={playing ? "Pausar recorrido" : "Reanudar recorrido"}
              >
                {playing ? <Pause className="size-3.5" /> : <Play className="size-3.5" />}
              </button>
            </div>

            <div
              id="tour-panel"
              role="tabpanel"
              aria-labelledby={`tour-tab-${current.id}`}
              className="mt-4 min-h-[10rem] rounded-2xl bg-paper p-4"
            >
              <div key={current.id} className="@container animate-in duration-300 fade-in-0 slide-in-from-bottom-1">
                <Panel product={product} config={config} onChange={updateConfig} />
              </div>
            </div>

            <Link
              href={`/carta/${product.slug}`}
              className="group mt-4 flex items-center justify-between rounded-full border border-foreground/12 px-5 py-3 text-sm font-medium transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
            >
              Abrir la ficha completa de {product.name}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

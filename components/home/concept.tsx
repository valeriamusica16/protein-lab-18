import { ArrowUpRight } from "lucide-react";

import { SmoothieCup } from "@/components/art/product-art";
import { InstagramIcon } from "@/components/brand/icons";
import { Logo } from "@/components/brand/logo";
import { SectionHeading } from "@/components/site/section-heading";
import { getProduct } from "@/lib/menu";
import { SITE } from "@/lib/site";

const PILLARS = [
  {
    title: "Todo a la vista",
    text: "Proteína, macros, ingredientes y alérgenos de cada producto, en gramos y sin letra pequeña.",
  },
  {
    title: "Tú eliges",
    text: "La proteína, la base, el dulzor y los boosters. Cada cambio recalcula la ficha al instante.",
  },
  {
    title: "Sin culpa",
    text: "No hay productos buenos ni malos: hay momentos, objetivos y gustos distintos. Te damos contexto, no reglas.",
  },
  {
    title: "Con criterio",
    text: "Cada ficha parte de recetas y gramajes reales, revisados con enfoque de nutrición funcional.",
  },
];

const POST = "@container aspect-[3/4] overflow-hidden rounded-xl border border-border bg-background";
const POST_INNER = "flex size-full flex-col items-center p-[9cqw] text-center";

function BasicNeedsPost() {
  const vanilla = getProduct("vanilla-lab");
  return (
    <li className={POST}>
      <div className={POST_INNER}>
        <p className="mt-[5cqw] text-[5.6cqw] font-semibold tracking-[0.04em] uppercase">Necesidades básicas</p>
        <ol className="mt-[4cqw] text-left font-serif text-[8.6cqw] leading-[1.25]">
          <li>1. Oxígeno</li>
          <li>2. Agua</li>
          <li className="flex items-start">
            3.
            {vanilla?.art.kind === "smoothie" ? (
              <SmoothieCup
                liquid={vanilla.art.liquid}
                speckle={vanilla.art.speckle}
                className="mt-[1cqw] ml-[2cqw] w-[36cqw]"
              />
            ) : null}
          </li>
        </ol>
        <p className="mt-auto max-w-[78%] self-start text-left font-serif text-[max(4cqw,0.55rem)] leading-snug text-foreground/80">
          Creamos opciones que se ven bien, saben bien y te hacen sentir bien.
        </p>
      </div>
    </li>
  );
}

function InstagramPosts() {
  return (
    <ul className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
      <BasicNeedsPost />
      <li className={POST}>
        <div className={POST_INNER}>
          <p className="mt-[18cqw] text-[11.5cqw] leading-[1.12] font-medium tracking-[0.04em] uppercase">
            Fuel
            <br />
            your body
          </p>
          <p className="mt-[6cqw] text-[5.4cqw] leading-snug">
            Empieza tu día
            <br />
            con proteína.
          </p>
          <Logo className="mt-auto text-[6cqw]" />
        </div>
      </li>
      <li className={POST}>
        <div className={POST_INNER}>
          <p className="text-[max(3cqw,0.45rem)] font-medium tracking-[0.3em] uppercase">Protein Lab</p>
          <div className="my-auto">
            <p className="text-[6.4cqw] leading-[1.3] font-light">
              Todos quieren
              <br />
              <span className="font-serif text-[1.15em] italic">el resultado.</span>
            </p>
            <span className="mx-auto my-[6cqw] block h-px w-[14cqw] bg-foreground/40" aria-hidden="true" />
            <p className="text-[6.4cqw] leading-[1.3] font-light">
              Pocos están dispuestos
              <br />
              a vivir <span className="font-serif text-[1.15em] italic">el proceso.</span>
            </p>
          </div>
          <p className="text-[max(2.6cqw,0.45rem)] leading-relaxed tracking-[0.18em] text-foreground/70 uppercase">
            Los grandes cambios no ocurren de un día para otro. Se construyen.
          </p>
        </div>
      </li>
      <li className={POST}>
        <div className={POST_INNER}>
          <p className="my-auto text-[8.6cqw] leading-[1.35] font-semibold tracking-[0.05em] uppercase">
            Entrena
            <br />
            Recupera
            <br />
            Repite
          </p>
          <Logo className="text-[6cqw]" />
        </div>
      </li>
    </ul>
  );
}

export function Concept() {
  return (
    <section id="concepto" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="grid gap-8 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
        <SectionHeading number="01" label="Concepto" title="Transparencia," accent="no restricción." />
        <p className="max-w-xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg lg:pb-1.5">
          En Protein Lab no te decimos qué no comer. Te mostramos qué tiene cada producto para que elijas con
          información y lo disfrutes sin culpa.
        </p>
      </div>

      <ul className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
        {PILLARS.map((pillar, index) => (
          <li key={pillar.title} className="border-t border-foreground/15 pt-6">
            <span className="eyebrow text-muted-foreground tabular-nums">0{index + 1}</span>
            <h3 className="mt-4 text-sm font-semibold tracking-[0.16em] uppercase">{pillar.title}</h3>
            <p className="mt-3 text-[0.95rem] leading-relaxed text-muted-foreground">{pillar.text}</p>
          </li>
        ))}
      </ul>

      <div className="mt-20 lg:mt-28">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <p className="text-2xl font-light tracking-tight sm:text-3xl">
            Lo que nos <span className="font-serif text-[1.12em] font-normal tracking-[-0.01em] italic">mueve.</span>
          </p>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="eyebrow inline-flex items-center gap-2 text-foreground/65 transition-colors hover:text-foreground"
          >
            <InstagramIcon className="size-4" />
            {SITE.instagramHandle}
            <ArrowUpRight className="size-3.5" />
          </a>
        </div>
        <InstagramPosts />
      </div>
    </section>
  );
}

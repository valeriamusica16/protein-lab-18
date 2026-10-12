import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { WeeklyLineup } from "@/components/home/weekly-lineup";
import { Button } from "@/components/ui/button";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 lg:px-8 lg:pt-24 lg:pb-24">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow text-muted-foreground">Know your protein · Envigado, Medellín</p>
          <h1 className="mt-7 text-[clamp(3.1rem,9.5vw,7rem)] leading-[0.98] font-light tracking-[-0.045em]">
            Nutrición
            <span className="block font-serif text-[1.08em] leading-[0.9] font-normal tracking-[-0.02em] italic">
              que se siente.
            </span>
          </h1>
          <p className="mx-auto mt-8 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">
            Smoothies, café y waffles de proteína con los ingredientes, los macros y los alérgenos a la vista.{" "}
            <span className="text-foreground">Conoce lo que eliges. Disfruta lo que te nutre.</span>
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button asChild size="lg" className="h-12 rounded-full px-7 text-[0.95rem]">
              <Link href="/#carta">
                Ver la carta
                <ArrowRight />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-12 rounded-full px-7 text-[0.95rem]">
              <Link href="/carta/berry-moon" prefetch>
                Abrir la ficha de Berry Moon
              </Link>
            </Button>
          </div>
        </div>
        <div className="mt-16 sm:mt-20">
          <WeeklyLineup />
        </div>
      </div>
    </section>
  );
}

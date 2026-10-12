import { ScanLine, SlidersHorizontal, Smartphone } from "lucide-react";

import { QrShowcase } from "@/components/home/qr-showcase";
import { SectionHeading } from "@/components/site/section-heading";

const STEPS = [
  { icon: ScanLine, title: "Escanea", text: "El código del vaso, del empaque o del mostrador." },
  { icon: Smartphone, title: "Abre la ficha", text: "Se abre en el navegador del celular. Sin apps ni registros." },
  { icon: SlidersHorizontal, title: "Elige con información", text: "Revisa macros y alérgenos, personaliza y pide." },
];

export function QrSection() {
  return (
    <div className="border-t border-border">
      <section id="qr" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <QrShowcase
          intro={
            <>
              <SectionHeading
                number="04"
                label="QR en local y packaging"
                title="Un QR en cada vaso."
                accent="Toda la ficha en tu celular."
                lead="En el mostrador, en la mesa o en el empaque: escaneas y ves al instante qué tiene lo que estás por pedir."
              />
              <ol className="mt-10 grid gap-x-6 gap-y-6 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                {STEPS.map((step, index) => (
                  <li key={step.title} className="border-t border-foreground/15 pt-5">
                    <div className="flex items-center justify-between">
                      <step.icon className="size-5" strokeWidth={1.5} aria-hidden="true" />
                      <span className="eyebrow text-muted-foreground tabular-nums">0{index + 1}</span>
                    </div>
                    <p className="mt-4 text-sm font-semibold tracking-[0.12em] uppercase">{step.title}</p>
                    <p className="mt-1.5 text-sm text-muted-foreground">{step.text}</p>
                  </li>
                ))}
              </ol>
            </>
          }
        />
      </section>
    </div>
  );
}

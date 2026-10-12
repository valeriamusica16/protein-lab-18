import { MenuExplorer } from "@/components/home/menu-explorer";
import { SectionHeading } from "@/components/site/section-heading";

export function MenuSection() {
  return (
    <section id="carta" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          number="03"
          label="La carta"
          title="Elige con"
          accent="información."
          lead="Filtra por lo que necesitas y abre cualquier producto para ver ingredientes, macros, alérgenos y cómo personalizarlo."
        />
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground lg:text-right">
          Preparamos todo en la misma barra, así que puede haber trazas de leche, gluten, maní y frutos secos. Si
          tienes una alergia severa, avísanos al pedir.
        </p>
      </div>
      <MenuExplorer />
    </section>
  );
}

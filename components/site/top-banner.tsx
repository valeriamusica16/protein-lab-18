import Link from "next/link";

export function TopBanner() {
  return (
    <div className="border-b border-border bg-paper">
      <p className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-3 gap-y-0.5 px-4 py-2 text-center text-[0.6rem] font-medium tracking-[0.22em] text-foreground/65 uppercase sm:text-[0.62rem]">
        <span>Propuesta visual para Protein Lab</span>
        <span className="hidden text-foreground/25 sm:inline" aria-hidden="true">
          ·
        </span>
        <span className="hidden sm:inline">Carta y valores de ejemplo</span>
        <Link
          href="/#propuesta"
          className="text-foreground underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-foreground"
        >
          Ver la propuesta
        </Link>
      </p>
    </div>
  );
}

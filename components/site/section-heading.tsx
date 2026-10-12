import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

export function SectionHeading({
  number,
  label,
  title,
  accent,
  accentBlock = false,
  lead,
  className,
}: {
  number: string;
  label: string;
  title: ReactNode;
  accent: ReactNode;
  accentBlock?: boolean;
  lead?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl", className)}>
      <p className="eyebrow flex items-center gap-3 text-muted-foreground">
        <span className="text-foreground tabular-nums">{number}</span>
        <span className="h-px w-8 bg-foreground/25" aria-hidden="true" />
        {label}
      </p>
      <h2 className="mt-6 text-[clamp(2.1rem,4.8vw,3.6rem)] leading-[1.06] font-light tracking-[-0.025em] text-balance">
        {title}{" "}
        <span className={cn("font-serif text-[1.12em] font-normal tracking-[-0.01em] italic", accentBlock && "block")}>
          {accent}
        </span>
      </h2>
      {lead ? (
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-pretty text-muted-foreground sm:text-lg">{lead}</p>
      ) : null}
    </div>
  );
}

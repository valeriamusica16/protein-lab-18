import { formatGrams, formatPercent } from "@/lib/format";
import type { Nutrients } from "@/lib/menu";
import { energyShares } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const MACROS = [
  { key: "protein", label: "Proteína", short: "P", color: "bg-macro-protein" },
  { key: "carbs", label: "Carbohidratos", short: "C", color: "bg-macro-carbs" },
  { key: "fat", label: "Grasas", short: "G", color: "bg-macro-fat" },
] as const;

export function energyLabel(nutrients: Nutrients) {
  const shares = energyShares(nutrients);
  return `Energía: ${formatPercent(shares.protein)} proteína, ${formatPercent(shares.carbs)} carbohidratos, ${formatPercent(shares.fat)} grasas`;
}

export function MacroTrack({ nutrients, className }: { nutrients: Nutrients; className?: string }) {
  const shares = energyShares(nutrients);
  return (
    <div
      className={cn("flex h-2 gap-0.5 overflow-hidden rounded-full bg-foreground/6", className)}
      role="img"
      aria-label={energyLabel(nutrients)}
    >
      {MACROS.map((macro) => (
        <span
          key={macro.key}
          className={cn("h-full rounded-full transition-[width] duration-500 ease-out", macro.color)}
          style={{ width: `${shares[macro.key]}%` }}
        />
      ))}
    </div>
  );
}

export function MacroBar({
  nutrients,
  className,
  trackClassName,
}: {
  nutrients: Nutrients;
  className?: string;
  trackClassName?: string;
}) {
  return (
    <div className={cn("space-y-2", className)}>
      <MacroTrack nutrients={nutrients} className={trackClassName} />
      <dl className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
        {MACROS.map((macro) => (
          <div key={macro.key} className="flex items-center gap-1.5">
            <span className={cn("size-2 rounded-full", macro.color)} aria-hidden="true" />
            <dt className="sr-only">{macro.label}</dt>
            <dd>
              <span className="font-medium text-foreground tabular-nums">{formatGrams(nutrients[macro.key])} g</span>{" "}
              {macro.short}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export { MACROS };

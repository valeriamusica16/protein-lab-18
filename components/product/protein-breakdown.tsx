import { formatGrams } from "@/lib/format";
import type { Ingredient } from "@/lib/nutrition";
import { cn } from "@/lib/utils";

const SHADES = ["bg-foreground", "bg-foreground/60", "bg-foreground/35", "bg-foreground/20", "bg-foreground/10"];

function shade(index: number) {
  return SHADES[Math.min(index, SHADES.length - 1)];
}

export function ProteinBreakdown({
  sources,
  total,
  listClassName,
}: {
  sources: readonly Ingredient[];
  total: number;
  listClassName?: string;
}) {
  return (
    <div>
      <div className="flex h-2 gap-0.5 overflow-hidden rounded-full">
        {sources.map((source, index) => (
          <span
            key={source.name}
            className={cn("h-full rounded-full transition-[width] duration-500 ease-out", shade(index))}
            style={{ width: `${(source.protein / total) * 100}%` }}
          />
        ))}
      </div>
      <ul className={cn("mt-3 grid grid-cols-1 gap-x-4 gap-y-1 text-xs @xl:grid-cols-2", listClassName)}>
        {sources.map((source, index) => (
          <li key={source.name} className="flex items-center gap-1.5">
            <span className={cn("size-2 shrink-0 rounded-full", shade(index))} aria-hidden="true" />
            <span className="truncate text-muted-foreground">{source.name}</span>
            <span className="ml-auto shrink-0 font-medium whitespace-nowrap tabular-nums">
              {formatGrams(source.protein)} g
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

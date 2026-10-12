import { AllergenIcon } from "@/components/brand/icons";
import { ALLERGEN_LABEL, type Allergen } from "@/lib/menu";
import { cn } from "@/lib/utils";

export function allergenSentence(allergens: readonly Allergen[]) {
  if (allergens.length === 0) return "Sin alérgenos principales";
  return `Contiene: ${allergens.map((allergen) => ALLERGEN_LABEL[allergen].toLowerCase()).join(", ")}`;
}

export function AllergenIcons({ allergens, className }: { allergens: readonly Allergen[]; className?: string }) {
  return (
    <div className={cn("flex min-w-0 items-center gap-1", className)}>
      <span className="sr-only">{allergenSentence(allergens)}</span>
      {allergens.map((allergen) => (
        <span
          key={allergen}
          title={ALLERGEN_LABEL[allergen]}
          aria-hidden="true"
          className="grid size-6 place-items-center rounded-full border border-foreground/12 text-foreground/70 sm:size-7"
        >
          <AllergenIcon allergen={allergen} className="size-3 shrink-0 sm:size-3.5" />
        </span>
      ))}
    </div>
  );
}

export function AllergenPills({
  allergens,
  className,
  pillClassName,
  iconClassName,
}: {
  allergens: readonly Allergen[];
  className?: string;
  pillClassName?: string;
  iconClassName?: string;
}) {
  if (allergens.length === 0) {
    return <p className={cn("text-sm text-muted-foreground", className)}>Sin alérgenos principales.</p>;
  }
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)} aria-label="Alérgenos">
      {allergens.map((allergen) => (
        <li
          key={allergen}
          className={cn(
            "inline-flex items-center gap-1.5 rounded-full border border-foreground/12 px-2.5 py-1 text-xs",
            pillClassName,
          )}
        >
          <AllergenIcon allergen={allergen} className={cn("size-3.5", iconClassName)} />
          {ALLERGEN_LABEL[allergen]}
        </li>
      ))}
    </ul>
  );
}

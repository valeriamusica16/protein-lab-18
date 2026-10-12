import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex flex-col items-end", className)}>
      <span className="sr-only">Protein Lab</span>
      <span aria-hidden="true" className="font-medium tracking-[0.03em]">
        PROTEIN
      </span>
      <span
        aria-hidden="true"
        className="mt-[0.2em] rounded-full border border-current py-[0.16em] pr-[0.36em] pl-[0.72em] text-[0.38em] font-medium tracking-[0.36em]"
      >
        LAB
      </span>
    </span>
  );
}

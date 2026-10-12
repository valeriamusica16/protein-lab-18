import { cn } from "@/lib/utils";

const PHRASES = [
  { text: "Know your protein", serif: false },
  { text: "Nutrición que se siente", serif: true },
  { text: "Fuel your body", serif: false },
  { text: "Entrena · Recupera · Repite", serif: false },
  { text: "Conoce lo que eliges", serif: true },
  { text: "Macros a la vista", serif: false },
  { text: "Disfruta lo que te nutre", serif: true },
  { text: "Sin azúcar añadido", serif: false },
];

function MarqueeRow() {
  return (
    <ul className="flex shrink-0 items-center">
      {PHRASES.map((phrase) => (
        <li key={phrase.text} className="flex items-center gap-10 pr-10 whitespace-nowrap sm:gap-14 sm:pr-14">
          <span
            className={cn(
              phrase.serif
                ? "font-serif text-2xl italic sm:text-[1.7rem]"
                : "text-[0.8rem] font-medium tracking-[0.3em] uppercase sm:text-sm",
            )}
          >
            {phrase.text}
          </span>
          <span className="size-1 rounded-full bg-foreground/35" />
        </li>
      ))}
    </ul>
  );
}

export function Marquee() {
  return (
    <section aria-label="Lo que nos define" className="overflow-hidden border-y border-border py-5 sm:py-6">
      <p className="sr-only">{PHRASES.map((phrase) => `${phrase.text}.`).join(" ")}</p>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]" aria-hidden="true">
        <MarqueeRow />
        <MarqueeRow />
      </div>
    </section>
  );
}

"use client";

import { useNow } from "@/hooks/use-now";
import { OPENING_HOURS, formatClock, getOpeningStatus } from "@/lib/hours";
import { cn } from "@/lib/utils";

export function OpeningHours() {
  const now = useNow();
  const status = now ? getOpeningStatus(now) : null;

  return (
    <div>
      <p
        className={cn(
          "inline-flex min-h-8 items-center gap-2 rounded-full px-3.5 py-1 text-sm",
          status?.isOpen ? "bg-foreground text-background" : "bg-muted text-muted-foreground",
        )}
        aria-live="polite"
      >
        <span
          className={cn(
            "size-1.5 rounded-full",
            status?.isOpen ? "bg-background" : status ? "bg-foreground/50" : "bg-muted-foreground/40",
          )}
          aria-hidden="true"
        />
        {status ? status.message : "Consultando horario…"}
      </p>
      <ul className="mt-5 divide-y divide-border text-sm">
        {OPENING_HOURS.map((schedule) => {
          const isToday = status?.todayKind === schedule.kind;
          return (
            <li key={schedule.kind} className="flex items-center justify-between gap-4 py-3">
              <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {schedule.label}
                {isToday ? (
                  <span className="rounded-full bg-foreground px-2 py-0.5 text-[0.55rem] font-medium tracking-[0.18em] text-background uppercase">
                    {status?.isHoliday ? "Hoy, festivo" : "Hoy"}
                  </span>
                ) : null}
              </span>
              <span className={cn("shrink-0 whitespace-nowrap tabular-nums", isToday && "font-medium")}>
                {formatClock(schedule.open)} – {formatClock(schedule.close)}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

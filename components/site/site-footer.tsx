import Link from "next/link";
import { ArrowUpRight, MapPin } from "lucide-react";

import { InstagramIcon } from "@/components/brand/icons";
import { Logo } from "@/components/brand/logo";
import { OPENING_HOURS, formatClock } from "@/lib/hours";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-paper">
      <div className="mx-auto max-w-7xl px-4 pt-20 pb-8 sm:px-6 lg:px-8 lg:pt-28">
        <div className="flex flex-col items-center text-center">
          <Logo className="text-[2.4rem] sm:text-[3.2rem]" />
          <p className="mt-8 font-serif text-3xl italic sm:text-4xl">Nutrición que se siente.</p>
          <p className="eyebrow mt-4 text-muted-foreground">Wellness, protein &amp; lifestyle.</p>
        </div>

        <div className="mt-16 grid gap-10 border-t border-border pt-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr_1fr]">
          <div>
            <h2 className="eyebrow text-muted-foreground">Know your protein</h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-foreground/75">
              Conoce lo que eliges. Disfruta lo que te nutre. Proteína, macros, ingredientes y alérgenos de cada
              producto, siempre a la vista.
            </p>
          </div>
          <div>
            <h2 className="eyebrow text-muted-foreground">Explora</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-foreground/75 transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-muted-foreground">Visítanos</h2>
            <address className="mt-4 text-sm leading-relaxed text-foreground/75 not-italic">
              <a
                href={SITE.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-start gap-2 transition-colors hover:text-foreground"
              >
                <MapPin className="mt-0.5 size-4 shrink-0" strokeWidth={1.5} />
                <span>
                  {SITE.address}
                  <br />
                  {SITE.city}
                </span>
              </a>
            </address>
            <ul className="mt-4 space-y-1 text-sm text-muted-foreground">
              {OPENING_HOURS.map((schedule) => (
                <li key={schedule.kind} className="flex justify-between gap-4 tabular-nums">
                  <span>{schedule.label}</span>
                  <span className="shrink-0 whitespace-nowrap text-foreground/75">
                    {formatClock(schedule.open)} – {formatClock(schedule.close)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-muted-foreground">Síguenos</h2>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-foreground"
            >
              <InstagramIcon className="size-4" />
              {SITE.instagramHandle}
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row sm:justify-between">
          <p>© Protein Lab · Muestra de diseño y desarrollo web</p>
          <p>Carta, precios, horarios y valores nutricionales de ejemplo.</p>
        </div>
      </div>
    </footer>
  );
}

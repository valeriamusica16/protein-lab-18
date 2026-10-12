import { MapPin, Navigation } from "lucide-react";

import { MapIllustration } from "@/components/art/map-illustration";
import { InstagramIcon } from "@/components/brand/icons";
import { OpeningHours } from "@/components/home/opening-hours";
import { SectionHeading } from "@/components/site/section-heading";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

export function Location() {
  return (
    <section id="ubicacion" className="mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
      <SectionHeading
        number="06"
        label="Ubicación"
        title="Pasa por el lab."
        accent="Te esperamos en Envigado."
        accentBlock
      />
      <div className="mt-12 grid gap-5 lg:grid-cols-[1fr_1.35fr]">
        <div className="flex flex-col rounded-2xl border border-border bg-background p-6 sm:p-8">
          <p className="eyebrow text-muted-foreground">Protein Lab {SITE.town}</p>
          <address className="mt-4 flex items-start gap-3 not-italic">
            <MapPin className="mt-1.5 size-5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
            <span className="text-2xl leading-tight font-light tracking-tight sm:text-3xl">
              {SITE.address}
              <span className="mt-1 block text-base text-muted-foreground">{SITE.city}</span>
            </span>
          </address>
          <div className="mt-8">
            <OpeningHours />
          </div>
          <div className="mt-auto flex flex-wrap gap-3 pt-8">
            <Button asChild size="lg" className="h-11 rounded-full px-6">
              <a href={SITE.mapsUrl} target="_blank" rel="noreferrer">
                <Navigation />
                Cómo llegar
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="h-11 rounded-full px-6">
              <a href={SITE.instagramUrl} target="_blank" rel="noreferrer">
                <InstagramIcon />
                Escríbenos
              </a>
            </Button>
          </div>
        </div>
        <MapIllustration />
      </div>
    </section>
  );
}

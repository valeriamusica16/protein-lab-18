"use client";

import Link from "next/link";
import { ArrowRight, ArrowUpRight, Menu } from "lucide-react";

import { InstagramIcon } from "@/components/brand/icons";
import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { NAV_LINKS, SITE } from "@/lib/site";

export function MobileNav() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-lg" className="size-9 rounded-full lg:hidden" aria-label="Abrir menú">
          <Menu className="size-5" />
        </Button>
      </SheetTrigger>
      <SheetContent closeLabel="Cerrar menú" className="sm:max-w-sm">
        <div className="px-6 pt-6">
          <Logo className="text-[1.2rem]" />
          <SheetTitle className="sr-only">Menú</SheetTitle>
          <SheetDescription className="sr-only">Secciones de la muestra de Protein Lab</SheetDescription>
        </div>
        <nav aria-label="Menú móvil" className="mt-10 px-6">
          <ul className="divide-y divide-border border-y border-border">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <SheetClose asChild>
                  <Link
                    href={link.href}
                    className="group flex items-center justify-between py-4 text-2xl font-light tracking-tight outline-none focus-visible:underline"
                  >
                    {link.label}
                    <ArrowRight className="size-4 text-muted-foreground transition-transform group-hover:translate-x-1" />
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="mt-auto space-y-3 px-6 pb-8">
          <SheetClose asChild>
            <Link
              href="/#propuesta"
              className="flex items-center justify-between rounded-2xl bg-foreground px-5 py-4 text-sm font-medium text-background"
            >
              Ver la propuesta
              <ArrowRight className="size-4" />
            </Link>
          </SheetClose>
          <a
            href={SITE.instagramUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 rounded-2xl border border-border px-5 py-4 text-sm font-medium"
          >
            <InstagramIcon className="size-4" />
            {SITE.instagramHandle}
            <ArrowUpRight className="ml-auto size-4 text-muted-foreground" />
          </a>
        </div>
      </SheetContent>
    </Sheet>
  );
}

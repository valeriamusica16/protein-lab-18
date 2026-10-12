import Link from "next/link";

import { InstagramIcon } from "@/components/brand/icons";
import { Logo } from "@/components/brand/logo";
import { CartButton } from "@/components/cart/cart-buttons";
import { MobileNav } from "@/components/site/mobile-nav";
import { Button } from "@/components/ui/button";
import { NAV_LINKS, SITE } from "@/lib/site";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/80 bg-background/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center gap-6 px-4 sm:h-[4.5rem] sm:px-6 lg:px-8">
        <Link
          href="/"
          aria-label="Protein Lab, inicio"
          className="rounded-md outline-none focus-visible:ring-3 focus-visible:ring-ring/30"
        >
          <Logo className="text-[1.2rem] sm:text-[1.35rem]" />
        </Link>
        <nav aria-label="Principal" className="mx-auto hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="eyebrow rounded-full px-3 py-2 text-foreground/55 transition-colors hover:text-foreground lg:px-4"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 lg:ml-0">
          <Button asChild variant="ghost" size="icon-lg" className="hidden size-9 rounded-full sm:inline-flex">
            <a href={SITE.instagramUrl} target="_blank" rel="noreferrer" aria-label={`Instagram ${SITE.instagramHandle}`}>
              <InstagramIcon className="size-[1.1rem]" />
            </a>
          </Button>
          <CartButton />
          <MobileNav />
        </div>
      </div>
    </header>
  );
}

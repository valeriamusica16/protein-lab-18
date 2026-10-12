import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Logo } from "@/components/brand/logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-28 text-center">
      <Logo className="text-[2.6rem]" />
      <p className="eyebrow mt-12 text-muted-foreground">Error 404</p>
      <h1 className="mt-4 text-5xl leading-[1.05] font-light tracking-tight sm:text-6xl">
        Esta ficha <span className="font-serif text-[1.12em] italic">no está en el lab.</span>
      </h1>
      <p className="mt-5 max-w-md text-muted-foreground">
        Puede que el producto ya no esté en la carta o que el enlace tenga un error. Te dejamos la carta completa.
      </p>
      <Button asChild size="lg" className="mt-9 h-12 rounded-full px-7">
        <Link href="/#carta">
          Ver la carta
          <ArrowRight />
        </Link>
      </Button>
    </section>
  );
}

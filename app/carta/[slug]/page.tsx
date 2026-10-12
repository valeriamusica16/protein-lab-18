import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { ProductCard } from "@/components/product/product-card";
import { ProductDetail } from "@/components/product/product-detail";
import { formatGrams } from "@/lib/format";
import { PRODUCTS, getProduct, type Product } from "@/lib/menu";
import { kcalOf } from "@/lib/nutrition";

export function generateStaticParams() {
  return PRODUCTS.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps<"/carta/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return { title: "Ficha no encontrada" };
  const description = `${product.summary} ${formatGrams(product.nutrients.protein)} g de proteína y ${kcalOf(product.nutrients)} kcal por porción, con ingredientes, macros y alérgenos a la vista.`;
  return {
    title: product.name,
    description,
    openGraph: { title: `${product.name} · Protein Lab`, description },
  };
}

function relatedTo(product: Product) {
  const distance = (other: Product) => ((other.day ?? 0) - (product.day ?? 0) + 7) % 7;
  const sameCategory = PRODUCTS.filter(
    (other) => other.category === product.category && other.slug !== product.slug,
  ).sort((a, b) => distance(a) - distance(b));
  const others = PRODUCTS.filter((other) => other.category !== product.category);
  return [...sameCategory, ...others].slice(0, 3);
}

export default async function ProductPage({ params }: PageProps<"/carta/[slug]">) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-7xl px-4 pt-8 pb-24 sm:px-6 lg:px-8 lg:pt-12 lg:pb-32">
      <nav aria-label="Ruta de navegación" className="flex items-center gap-2">
        <Link
          href="/#carta"
          className="eyebrow inline-flex items-center gap-2 text-foreground/55 transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          La carta
        </Link>
        <span className="text-foreground/25" aria-hidden="true">
          /
        </span>
        <span className="eyebrow text-foreground" aria-current="page">
          {product.name}
        </span>
      </nav>

      <ProductDetail slug={product.slug} />

      <section aria-labelledby="relacionados" className="mt-24 border-t border-border pt-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="relacionados" className="text-2xl font-light tracking-tight sm:text-3xl">
            Sigue <span className="font-serif text-[1.12em] font-normal tracking-[-0.01em] italic">explorando.</span>
          </h2>
          <Link
            href="/#carta"
            className="eyebrow inline-flex items-center gap-2 text-foreground/65 transition-colors hover:text-foreground"
          >
            Toda la carta
            <ArrowRight className="size-3.5" />
          </Link>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
          {relatedTo(product).map((item) => (
            <ProductCard key={item.slug} product={item} />
          ))}
        </div>
      </section>
    </div>
  );
}

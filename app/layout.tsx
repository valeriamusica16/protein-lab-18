import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Montserrat } from "next/font/google";

import { CartProvider } from "@/components/cart/cart-provider";
import { CartSheet } from "@/components/cart/cart-sheet";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { TopBanner } from "@/components/site/top-banner";
import { Toaster } from "@/components/ui/sonner";
import { SITE } from "@/lib/site";

import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const title = `${SITE.name} · ${SITE.tagline}`;

export const metadata: Metadata = {
  title: {
    default: title,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  openGraph: {
    title,
    description: SITE.description,
    siteName: SITE.name,
    locale: "es_CO",
    type: "website",
  },
  twitter: {
    card: "summary",
    title,
    description: SITE.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${montserrat.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col">
        <CartProvider>
          <TopBanner />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <CartSheet />
          <Toaster />
        </CartProvider>
      </body>
    </html>
  );
}

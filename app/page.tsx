import { Concept } from "@/components/home/concept";
import { Hero } from "@/components/home/hero";
import { KnowYourProtein } from "@/components/home/know-your-protein";
import { Location } from "@/components/home/location";
import { Marquee } from "@/components/home/marquee";
import { MenuSection } from "@/components/home/menu-section";
import { Orders } from "@/components/home/orders";
import { Proposal } from "@/components/home/proposal";
import { QrSection } from "@/components/home/qr-section";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee />
      <Concept />
      <KnowYourProtein />
      <MenuSection />
      <QrSection />
      <Orders />
      <Location />
      <Proposal />
    </>
  );
}

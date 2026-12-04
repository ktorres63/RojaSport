import { AboutSection } from "@/components/sections/about";
import { BenefitsSection } from "@/components/sections/benefits";
import { CollectionsSection } from "@/components/sections/collections";
import { FeaturedProductsSection } from "@/components/sections/featured-products";
import { HeroSection } from "@/components/sections/hero";
import { WhatsAppCtaSection } from "@/components/sections/whatsapp-cta";

export default function Home() {
  return (
    <>
      <HeroSection />
      <CollectionsSection />
      <FeaturedProductsSection />
      <AboutSection />
      <BenefitsSection />
      <WhatsAppCtaSection />
    </>
  );
}

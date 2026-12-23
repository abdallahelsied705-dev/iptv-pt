import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/config/site";
import { homeTitle } from "@/lib/year";
import { PROMO } from "@/lib/promo-config";
import { SiteHeader } from "@/components/site-header";
import { HeroSection } from "@/components/hero-section";
import { DeviceMarquee } from "@/components/device-marquee";
import { DevicesSection } from "@/components/devices-section";
import { AppsPreviewSection } from "@/components/apps-preview-section";
import { FeaturesSection } from "@/components/features-section";
import { ChannelsSection } from "@/components/channels-section";
import { HowItWorksSection } from "@/components/how-it-works-section";
import { PricingSection } from "@/components/pricing-section";
import { ChristmasOffer } from "@/components/christmas-offer";
import { ComparisonSection } from "@/components/comparison-section";
import { TestimonialsSection } from "@/components/testimonials-section";
import { FaqSection } from "@/components/faq-section";
import { HomeGuideSection } from "@/components/home-guide-section";
import { BlogPreviewSection } from "@/components/blog-preview-section";
import { CtaSection } from "@/components/cta-section";
import { SiteFooter } from "@/components/site-footer";
import { StructuredData } from "@/components/structured-data";

// Revalida a cada hora — garante que artigos agendados aparecem na secção
// de blog da homepage automaticamente, sem novo deploy.
export const revalidate = 3600;

// Natal: só a meta description muda, e volta sozinha ao texto normal depois de PROMO.endsAt
// (a página revalida a cada hora). Título, H1 e schema ficam iguais.
const XMAS_DESCRIPTION =
  "IPTV Portugal com +25.000 canais, futebol em direto e 4K desde €15/mês, sem fidelização. Oferta de Natal: até 3 meses grátis. Suporte 24/7.";

export function generateMetadata(): Metadata {
  const xmas = PROMO.enabled && Date.now() < Date.parse(PROMO.endsAt);
  const description = xmas ? XMAS_DESCRIPTION : siteConfig.description;
  return {
    ...pageMetadata({ title: homeTitle(), description, path: "/" }),
    title: { absolute: homeTitle() },
  };
}

export default function HomePage() {
  return (
    <>
      <StructuredData />
      <SiteHeader />
      <main>
        <HeroSection />
        <div className="xo-section shell" role="region" aria-label="Oferta de Natal">
          <ChristmasOffer />
        </div>
        <PricingSection showDetailsLink />
        <DeviceMarquee />
        <DevicesSection />
        <AppsPreviewSection />
        <FeaturesSection />
        <ChannelsSection />
        <HowItWorksSection />
        <ComparisonSection />
        <TestimonialsSection />
        <HomeGuideSection />
        <FaqSection />
        <BlogPreviewSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}

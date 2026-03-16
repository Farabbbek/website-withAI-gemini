import { createMetadata } from "@/lib/seo";
import { HeroSection } from "@/components/sections/hero-section";
import { ProblemSection } from "@/components/sections/problem-section";
import { FeaturesShowcaseSection } from "@/components/sections/features-showcase-section";
import { SolutionSection } from "@/components/sections/solution-section";
import { HowItWorksSection } from "@/components/sections/how-it-works-section";
import { IntegrationsSection } from "@/components/sections/integrations-section";
import { DemoPreviewSection } from "@/components/sections/demo-preview-section";
import { IndustriesSection } from "@/components/sections/industries-section";
import { PricingSection } from "@/components/sections/pricing-section";
import { FaqSection } from "@/components/sections/faq-section";
import { FinalCtaSection } from "@/components/sections/final-cta-section";
import { Footer } from "@/components/layout/footer";

export const metadata = createMetadata(
  "AI Assistant Automation",
  "Automate customer conversations across Telegram, WhatsApp, Instagram and website chat.",
  "/",
);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <div className="relative -mt-12 pt-12 content-transition-bg">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-transparent via-[#0a1018]/78 to-[#0a1018]" />
        <div className="relative z-10">
          <ProblemSection />
          <FeaturesShowcaseSection />
          <SolutionSection />
          <HowItWorksSection />
          <IntegrationsSection />
          <DemoPreviewSection />
          <IndustriesSection />
          <PricingSection />
          <FaqSection />
          <FinalCtaSection />
          <Footer />
        </div>
      </div>
    </>
  );
}

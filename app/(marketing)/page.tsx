import { CtaSection } from "@/components/marketing/cta-section";
import { FaqSection } from "@/components/marketing/faq-section";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { MarketingHero } from "@/components/marketing/hero";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl space-y-20 px-6 py-16">
      <MarketingHero />
      <FeatureGrid />
      <FaqSection />
      <CtaSection />
    </div>
  );
}

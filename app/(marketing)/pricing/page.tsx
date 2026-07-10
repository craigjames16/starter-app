import { FaqSection } from "@/components/marketing/faq-section";
import { PageHeader } from "@/components/marketing/page-header";
import { PricingTable } from "@/components/marketing/pricing-table";

export const metadata = {
  title: "Pricing",
  description: "Simple pricing for getting started and scaling your SaaS.",
};

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-16 px-6 py-16">
      <PageHeader
        title="Pricing"
        description="Start free, then upgrade to Pro with Stripe Checkout (or simulate it in mock mode)."
      />
      <PricingTable />
      <FaqSection />
    </div>
  );
}

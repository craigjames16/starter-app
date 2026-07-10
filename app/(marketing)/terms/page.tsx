import {
  LegalDocument,
  legalPlaceholders,
  termsSections,
} from "@/components/marketing/legal-document";

export const metadata = {
  title: "Terms of Service",
  description: "Terms of service placeholder for your SaaS.",
};

export default function TermsPage() {
  return (
    <div className="px-6 py-16">
      <LegalDocument
        title="Terms of Service"
        intro={legalPlaceholders.termsIntro}
        lastUpdated={legalPlaceholders.termsLastUpdated}
        sections={termsSections}
      />
    </div>
  );
}

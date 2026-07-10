import {
  LegalDocument,
  legalPlaceholders,
  privacySections,
} from "@/components/marketing/legal-document";

export const metadata = {
  title: "Privacy Policy",
  description: "Privacy policy placeholder for your SaaS.",
};

export default function PrivacyPage() {
  return (
    <div className="px-6 py-16">
      <LegalDocument
        title="Privacy Policy"
        intro={legalPlaceholders.privacyIntro}
        lastUpdated={legalPlaceholders.privacyLastUpdated}
        sections={privacySections}
      />
    </div>
  );
}

import { legalPlaceholders, siteConfig } from "@/config/site";

export function LegalDocument({
  title,
  intro,
  lastUpdated,
  sections,
}: {
  title: string;
  intro: string;
  lastUpdated: string;
  sections: Array<{ heading: string; body: string }>;
}) {
  return (
    <article className="mx-auto max-w-3xl space-y-8">
      <header className="space-y-3">
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        <p className="text-sm text-zinc-500">Last updated: {lastUpdated}</p>
        <p className="text-base leading-7 text-zinc-600 dark:text-zinc-400">{intro}</p>
      </header>
      <div className="space-y-6">
        {sections.map((section) => (
          <section key={section.heading} className="space-y-2">
            <h2 className="text-lg font-medium">{section.heading}</h2>
            <p className="text-sm leading-7 text-zinc-600 dark:text-zinc-400">
              {section.body}
            </p>
          </section>
        ))}
      </div>
      <p className="rounded-md border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900 dark:border-amber-900 dark:bg-amber-950 dark:text-amber-200">
        Placeholder only. Replace with counsel-reviewed legal copy for {siteConfig.companyName}{" "}
        before launch.
      </p>
    </article>
  );
}

export const privacySections = [
  {
    heading: "Information we collect",
    body: "Describe what personal data your product collects, such as account details, usage data, and billing information.",
  },
  {
    heading: "How we use information",
    body: "Explain how collected data supports authentication, product functionality, support, and billing.",
  },
  {
    heading: "Contact",
    body: `Questions about this policy can be sent to ${siteConfig.supportEmail}.`,
  },
];

export const termsSections = [
  {
    heading: "Acceptance of terms",
    body: "By accessing or using the service, users agree to these terms and any policies referenced here.",
  },
  {
    heading: "Accounts and billing",
    body: "Describe account responsibilities, acceptable use, subscription terms, and payment obligations.",
  },
  {
    heading: "Contact",
    body: `Questions about these terms can be sent to ${siteConfig.supportEmail}.`,
  },
];

export { legalPlaceholders };

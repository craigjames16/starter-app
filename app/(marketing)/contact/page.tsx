import { ContactForm } from "@/components/marketing/contact-form";
import { PageHeader } from "@/components/marketing/page-header";
import { siteConfig } from "@/config/site";

export const metadata = {
  title: "Contact",
  description: "Get in touch with questions about the kit or your project.",
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-6 py-16">
      <PageHeader
        title="Contact"
        description={`Questions about ${siteConfig.name}? Send a message and we will follow up at ${siteConfig.supportEmail}.`}
      />
      <ContactForm />
    </div>
  );
}

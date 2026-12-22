import { CTASection } from "@/components/common/CTASection";
import { FAQStructuredData } from "@/components/common/FAQStructuredData";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about transportation, vehicles, shifting and enquiries with JAI SIYA RAM TRANSPORT SERVICE.",
  path: "/faq",
  keywords: ["transport service FAQ", "logistics questions India"],
});

export default function FAQPage() {
  return (
    <>
      <FAQStructuredData />
      <PageHero
        eyebrow="FAQ"
        path="/faq"
        title="Frequently Asked Questions"
        description="A clear guide to how our transportation services work. If something is not covered here, our team is happy to help."
      />

      <section className="section-padding bg-mist">
        <div className="container mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Good To Know"
            title={<>Questions we <span className="text-orange-600">hear most</span></>}
            description="Everything you need to know before sharing a transportation requirement with us."
          />

          <div className="mt-14">
            <FAQAccordion />
          </div>
        </div>
      </section>

      <CTASection
        title="Still have a question?"
        description="Call us, message us on WhatsApp, or send your requirement through the contact page. We will talk through the details with you."
        primaryLabel="Contact Our Team"
      />
    </>
  );
}

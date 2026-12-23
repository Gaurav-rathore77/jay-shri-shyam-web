import { CTASection } from "@/components/common/CTASection";
import { FAQStructuredData } from "@/components/common/FAQStructuredData";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { FAQAccordion } from "@/components/faq/FAQAccordion";
import { getSiteContent } from "@/data/localized";
import { getLang } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Frequently Asked Questions",
  description:
    "Answers to common questions about transportation, vehicles, shifting and enquiries with JAY SHRI SHYAM TRANSPORT.",
  path: "/faq",
  keywords: ["transport service FAQ", "logistics questions India"],
});

const copy = {
  en: {
    eyebrow: "FAQ",
    title: "Frequently Asked Questions",
    description:
      "A clear guide to how our transportation services work. If something is not covered here, our team is happy to help.",
    sectionEyebrow: "Good To Know",
    sectionTitleLead: "Questions we",
    sectionTitleAccent: "hear most",
    sectionDescription:
      "Everything you need to know before sharing a transportation requirement with us.",
    ctaTitle: "Still have a question?",
    ctaDescription:
      "Call us, message us on WhatsApp, or send your requirement through the contact page. We will talk through the details with you.",
    ctaLabel: "Contact Our Team",
  },
  hi: {
    eyebrow: "सामान्य प्रश्न",
    title: "अक्सर पूछे जाने वाले प्रश्न",
    description:
      "हमारी ट्रांसपोर्ट सेवाएं कैसे काम करती हैं, इसके लिए स्पष्ट मार्गदर्शिका। अगर यहां आपके सवाल का जवाब नहीं है, तो हमारी टीम मदद करने में खुशी महसूस करेगी।",
    sectionEyebrow: "जानने योग्य बातें",
    sectionTitleLead: "सबसे ज़्यादा पूछे जाने वाले",
    sectionTitleAccent: "सवाल",
    sectionDescription:
      "हमारे साथ ट्रांसपोर्ट आवश्यकता साझा करने से पहले जानने योग्य सभी बातें।",
    ctaTitle: "क्या अब भी कोई सवाल है?",
    ctaDescription:
      "हमें कॉल करें, WhatsApp पर संदेश भेजें, या संपर्क पृष्ठ के माध्यम से अपनी आवश्यकता भेजें। हम आपके साथ विवरण पर चर्चा करेंगे।",
    ctaLabel: "हमारी टीम से संपर्क करें",
  },
} as const;

export default async function FAQPage() {
  const lang = await getLang();
  const t = copy[lang];
  const { faqItems } = getSiteContent(lang);

  return (
    <>
      <FAQStructuredData items={faqItems} />
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        path="/faq"
        title={t.title}
        description={t.description}
      />

      <section className="section-padding bg-mist">
        <div className="container mx-auto max-w-4xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow={t.sectionEyebrow}
            title={
              <>
                {t.sectionTitleLead}{" "}
                <span className="text-orange-600">{t.sectionTitleAccent}</span>
              </>
            }
            description={t.sectionDescription}
          />

          <div className="mt-14">
            <FAQAccordion items={faqItems} />
          </div>
        </div>
      </section>

      <CTASection
        lang={lang}
        title={t.ctaTitle}
        description={t.ctaDescription}
        primaryLabel={t.ctaLabel}
      />
    </>
  );
}

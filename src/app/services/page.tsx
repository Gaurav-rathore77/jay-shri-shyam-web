import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceDetailRow } from "@/components/services/ServiceDetailRow";
import { ServicesQuickIndex } from "@/components/services/ServicesQuickIndex";
import { getSiteContent } from "@/data/localized";
import { getLang } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Our Services",
  description:
    "Explore goods transportation, full truck loads, packers and movers, shifting, local and intercity transport services across India.",
  path: "/services",
  keywords: [
    "goods transportation services",
    "truck transportation",
    "packers and movers",
    "commercial transportation",
  ],
});

const copy = {
  en: {
    eyebrow: "Services",
    title: "Transport Services Built Around Your Business",
    description:
      "From local deliveries to intercity freight and complete shifting support, we provide practical transport solutions backed by a 500+ vehicle fleet and all-India reach.",
    sectionEyebrow: "What We Offer",
    sectionTitleLead: "Detailed services for",
    sectionTitleAccent: "every kind of movement",
    sectionDescription:
      "Each service is planned around the consignment, the route and your delivery timeline — with clear support from enquiry to arrival.",
    ctaTitle: "Need help choosing the right service?",
    ctaDescription:
      "Tell us what you are moving and where it needs to go. We will suggest the most suitable transport option and share a clear quote.",
    ctaLabel: "Enquire Now",
  },
  hi: {
    eyebrow: "सेवाएं",
    title: "आपके व्यवसाय के अनुसार बनी ट्रांसपोर्ट सेवाएं",
    description:
      "लोकल डिलीवरी से लेकर इंटरसिटी माल और पूरी शिफ्टिंग सहायता तक, हम 500+ वाहनों के फ्लीट और पूरे भारत में पहुंच के साथ व्यावहारिक ट्रांसपोर्ट समाधान देते हैं।",
    sectionEyebrow: "हम क्या प्रदान करते हैं",
    sectionTitleLead: "हर तरह के आवागमन के लिए",
    sectionTitleAccent: "विस्तृत सेवाएं",
    sectionDescription:
      "हर सेवा की योजना खेप, रूट और आपकी डिलीवरी समय-सीमा के अनुसार बनती है — पूछताछ से लेकर पहुंचने तक स्पष्ट सहायता के साथ।",
    ctaTitle: "सही सेवा चुनने में मदद चाहिए?",
    ctaDescription:
      "हमें बताएं कि आप क्या भेज रहे हैं और उसे कहां पहुंचाना है। हम सबसे उपयुक्त ट्रांसपोर्ट विकल्प सुझाएंगे और स्पष्ट कोटेशन देंगे।",
    ctaLabel: "अभी पूछताछ करें",
  },
} as const;

export default async function ServicesPage() {
  const lang = await getLang();
  const t = copy[lang];
  const { detailServices } = getSiteContent(lang);

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        path="/services"
        title={t.title}
        description={t.description}
      />

      <ServicesQuickIndex lang={lang} />

      <section className="section-padding bg-mist">
        <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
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

          <div className="mt-14 space-y-8">
            {detailServices.map((service, index) => (
              <ServiceDetailRow key={service.id} service={service} index={index} lang={lang} />
            ))}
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

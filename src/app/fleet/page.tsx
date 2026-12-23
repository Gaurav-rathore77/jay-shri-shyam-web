import { SectionHeading } from "@/components/common/SectionHeading";
import { PageHero } from "@/components/common/PageHero";
import { FleetEnquiryBand } from "@/components/fleet/FleetEnquiryBand";
import { FleetHighlights } from "@/components/fleet/FleetHighlights";
import { FleetTypeCard } from "@/components/fleet/FleetTypeCard";
import { getSiteContent } from "@/data/localized";
import { getLang } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Our Fleet",
  description:
    "Explore the vehicle categories available with JAY SHRI SHYAM TRANSPORT for transportation across India.",
  path: "/fleet",
  keywords: ["truck transportation", "commercial transportation", "transport fleet India"],
});

const copy = {
  en: {
    eyebrow: "Our Fleet",
    title: "Transportation Vehicles for Every Requirement",
    description:
      "From pickups for smaller consignments to heavy and specialized vehicles for larger freight, we plan vehicle selection around what you need to move.",
    sectionEyebrow: "Vehicle Categories",
    sectionTitleLead: "The right transport for",
    sectionTitleAccent: "your consignment",
    sectionDescription:
      "Explore the types of vehicles we arrange, along with the kinds of movements they are commonly used for.",
  },
  hi: {
    eyebrow: "हमारा फ्लीट",
    title: "हर आवश्यकता के लिए ट्रांसपोर्ट वाहन",
    description:
      "छोटी खेप के लिए पिकअप से लेकर बड़े माल के लिए हेवी और स्पेशलाइज्ड वाहनों तक, हम वाहन का चयन आपकी ज़रूरत के अनुसार करते हैं।",
    sectionEyebrow: "वाहन श्रेणियां",
    sectionTitleLead: "आपकी खेप के लिए",
    sectionTitleAccent: "सही ट्रांसपोर्ट",
    sectionDescription:
      "हम जिन प्रकार के वाहनों की व्यवस्था करते हैं और वे आम तौर पर किस तरह के आवागमन में उपयोग होते हैं, उन्हें जानें।",
  },
} as const;

export default async function FleetPage() {
  const lang = await getLang();
  const t = copy[lang];
  const { fleetTypes } = getSiteContent(lang);

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        path="/fleet"
        title={t.title}
        description={t.description}
      />

      <FleetHighlights lang={lang} />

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

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {fleetTypes.map((vehicle, index) => (
              <FleetTypeCard key={vehicle.id} vehicle={vehicle} index={index} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      <FleetEnquiryBand lang={lang} />
    </>
  );
}

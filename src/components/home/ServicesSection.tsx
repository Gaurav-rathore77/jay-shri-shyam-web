import { SectionHeading } from "@/components/common/SectionHeading";
import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";
import { HomeServiceCard } from "./HomeServiceCard";

const copy = {
  en: {
    eyebrow: "Our Services",
    titleLead: "Transport solutions for",
    titleAccent: "every business need",
    description:
      "Practical, well-coordinated services built around the way your business moves goods.",
  },
  hi: {
    eyebrow: "हमारी सेवाएं",
    titleLead: "हर व्यावसायिक ज़रूरत के लिए",
    titleAccent: "ट्रांसपोर्ट समाधान",
    description:
      "व्यावहारिक और सुव्यवस्थित सेवाएं, आपके व्यवसाय के सामान भेजने के तरीके के अनुसार तैयार।",
  },
} as const;

export interface ServicesSectionProps {
  lang: Lang;
}

export function ServicesSection({ lang }: ServicesSectionProps) {
  const t = copy[lang];
  const { homeServices } = getSiteContent(lang);

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow={t.eyebrow}
          title={
            <>
              {t.titleLead} <span className="text-orange-600">{t.titleAccent}</span>
            </>
          }
          description={t.description}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((service, index) => (
            <HomeServiceCard key={service.id} service={service} index={index} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;

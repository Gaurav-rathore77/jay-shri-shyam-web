import Image from "next/image";
import { Globe2, Layers3, MapPin, Truck } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { Lang } from "@/lib/i18n";

const overviewImage = "/images/india/india-highway-trucks.jpg";

const copy = {
  en: {
    imageAlt: "Commercial truck moving along an Indian highway",
    badgeTitle: "Mundka, Delhi",
    badgeSubtitle: "Serving all of India",
    eyebrow: "Company Overview",
    titleLead: "Built around",
    titleAccent: "dependable movement",
    description:
      "JAY SHRI SHYAM TRANSPORT is a transport and logistics company based in Mundka, Delhi, focused on moving goods safely and on schedule.",
    paragraphOne:
      "Our work covers goods transportation, full truck loads, shifting support and vehicle-and-load planning for businesses across India. Every requirement is handled with a clear plan, suitable transport and steady communication.",
    paragraphTwo:
      "With a fleet capacity of over 500 vehicles and all-India service coverage, we bring scale to each shipment while keeping our operations customer-focused and easy to work with.",
    facts: [
      { value: "500+", label: "Fleet Vehicles" },
      { value: "All India", label: "Service Coverage" },
      { value: "Multiple", label: "Transport Solutions" },
      { value: "Mundka", label: "Delhi Base" },
    ],
  },
  hi: {
    imageAlt: "भारतीय राजमार्ग पर चलता कमर्शियल ट्रक",
    badgeTitle: "मुंडका, दिल्ली",
    badgeSubtitle: "पूरे भारत में सेवा",
    eyebrow: "कंपनी परिचय",
    titleLead: "भरोसेमंद आवागमन",
    titleAccent: "के इर्द-गिर्द बना",
    description:
      "JAY SHRI SHYAM TRANSPORT मुंडका, दिल्ली स्थित एक ट्रांसपोर्ट और लॉजिस्टिक्स कंपनी है, जो सामान को सुरक्षित और समय पर पहुंचाने पर केंद्रित है।",
    paragraphOne:
      "हमारा काम पूरे भारत में व्यवसायों के लिए गुड्स ट्रांसपोर्टेशन, फुल ट्रक लोड, शिफ्टिंग सहायता और वाहन-लोड प्लानिंग को कवर करता है। हर आवश्यकता को स्पष्ट योजना, उपयुक्त ट्रांसपोर्ट और निरंतर संवाद के साथ पूरा किया जाता है।",
    paragraphTwo:
      "500+ वाहनों की फ्लीट क्षमता और पूरे भारत में सेवा कवरेज के साथ, हम हर शिपमेंट को बड़े पैमाने का समर्थन देते हैं और अपने संचालन को ग्राहक-केंद्रित और आसान बनाए रखते हैं।",
    facts: [
      { value: "500+", label: "फ्लीट वाहन" },
      { value: "पूरे भारत में", label: "सेवा कवरेज" },
      { value: "कई", label: "ट्रांसपोर्ट समाधान" },
      { value: "मुंडका", label: "दिल्ली बेस" },
    ],
  },
} as const;

const factIcons = [Truck, Globe2, Layers3, MapPin];

export interface CompanyOverviewProps {
  lang: Lang;
}

export function CompanyOverview({ lang }: CompanyOverviewProps) {
  const t = copy[lang];

  return (
    <section className="section-padding overflow-hidden bg-mist">
      <div className="container mx-auto grid gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <AnimatedSection>
          <div className="relative mx-auto max-w-xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white bg-white shadow-card">
              <Image
                src={overviewImage}
                alt={t.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-navy/10" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-6 -right-2 flex items-center gap-3 rounded-2xl bg-navy px-5 py-4 text-white shadow-lift sm:-right-6">
              <MapPin size={19} className="text-orange" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold">{t.badgeTitle}</p>
                <p className="text-xs text-white/60">{t.badgeSubtitle}</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} direction="left">
          <SectionHeading
            align="left"
            eyebrow={t.eyebrow}
            title={
              <>
                {t.titleLead} <span className="text-orange-600">{t.titleAccent}</span>
              </>
            }
            description={t.description}
          />
          <p className="mt-6 text-base leading-relaxed text-slate-600">{t.paragraphOne}</p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{t.paragraphTwo}</p>

          <div className="mt-9 grid grid-cols-2 gap-4">
            {t.facts.map((fact, index) => {
              const Icon = factIcons[index];
              return (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-navy/10 bg-white p-5 shadow-soft"
                >
                  <Icon size={21} className="text-orange" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-extrabold text-navy">{fact.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-600">{fact.label}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default CompanyOverview;

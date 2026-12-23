import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import type { Lang } from "@/lib/i18n";

const mainImage = "/images/india/india-truck-mountain.jpg";
const detailImage = "/images/india/india-forklift-yard.jpg";

const copy = {
  en: {
    mainAlt: "Decorated Indian truck travelling on a mountain highway",
    detailAlt: "Forklifts in an industrial logistics yard in India",
    location: "Mundka, Delhi",
    eyebrow: "About Us",
    title: "Your Trusted Partner in Transportation & Logistics",
    description:
      "We move goods with care, planning and dependable follow-through — from local pickups to long-distance freight across India.",
    paragraphOne:
      "Our transportation and logistics services cover the movement of everyday goods, full truck loads, business shifting and intercity deliveries. Each requirement is handled with a clear plan and the right vehicle for the load.",
    paragraphTwo:
      "With a fleet of over 500 vehicles and an all-India operating reach, we bring scale to every shipment while keeping service personal, organised and reliable.",
    cta: "Discover Our Company",
  },
  hi: {
    mainAlt: "पहाड़ी राजमार्ग पर चलता सजा-धजा भारतीय ट्रक",
    detailAlt: "भारत के एक औद्योगिक लॉजिस्टिक्स यार्ड में फोर्कलिफ्ट",
    location: "मुंडका, दिल्ली",
    eyebrow: "हमारे बारे में",
    title: "ट्रांसपोर्टेशन और लॉजिस्टिक्स में आपका भरोसेमंद पार्टनर",
    description:
      "हम सावधानी, योजना और भरोसेमंद फॉलो-थ्रू के साथ सामान पहुंचाते हैं — लोकल पिकअप से लेकर पूरे भारत में लंबी दूरी के माल तक।",
    paragraphOne:
      "हमारी ट्रांसपोर्ट और लॉजिस्टिक्स सेवाओं में रोज़मर्रा के सामान, फुल ट्रक लोड, व्यवसायों की शिफ्टिंग और इंटरसिटी डिलीवरी शामिल हैं। हर आवश्यकता को स्पष्ट योजना और लोड के अनुसार सही वाहन के साथ पूरा किया जाता है।",
    paragraphTwo:
      "500+ वाहनों के फ्लीट और पूरे भारत में संचालन क्षेत्र के साथ, हम हर शिपमेंट को बड़े पैमाने का समर्थन देते हैं और सेवा को व्यक्तिगत, व्यवस्थित और भरोसेमंद बनाए रखते हैं।",
    cta: "हमारी कंपनी के बारे में जानें",
  },
} as const;

export interface AboutIntroProps {
  lang: Lang;
}

export function AboutIntro({ lang }: AboutIntroProps) {
  const t = copy[lang];

  return (
    <section className="section-padding overflow-hidden bg-mist">
      <div className="container mx-auto grid gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <AnimatedSection className="relative">
          <div className="relative mx-auto max-w-xl pb-14 pr-6 sm:pb-16 sm:pr-10">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-white bg-white shadow-card">
              <Image
                src={mainImage}
                alt={t.mainAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-1 right-0 h-36 w-36 overflow-hidden rounded-3xl border-4 border-mist bg-white shadow-lift sm:h-48 sm:w-48">
              <Image
                src={detailImage}
                alt={t.detailAlt}
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>

            <div className="absolute -top-4 left-4 flex items-center gap-2 rounded-xl bg-navy px-4 py-3 text-white shadow-lift sm:left-6">
              <MapPin size={16} className="text-orange" aria-hidden="true" />
              <span className="text-xs font-bold">{t.location}</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} direction="left">
          <SectionHeading
            align="left"
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          <p className="mt-6 text-base leading-relaxed text-slate-600">{t.paragraphOne}</p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{t.paragraphTwo}</p>
          <div className="mt-9">
            <PrimaryButton href="/about" icon={<ArrowRight size={18} aria-hidden="true" />}>
              {t.cta}
            </PrimaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default AboutIntro;

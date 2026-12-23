import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import type { Lang } from "@/lib/i18n";

const bandImage = "/images/india/india-highway-trucks.jpg";

const copy = {
  en: {
    imageAlt: "Commercial trucks moving along an Indian highway",
    badge: "Vehicle Enquiry",
    title: "Need a specific vehicle for your shipment?",
    description:
      "Share the load, the route and your timeline. We will discuss the available vehicle options and help you choose the right one for the movement.",
    cta: "Discuss Your Requirement",
  },
  hi: {
    imageAlt: "भारतीय राजमार्ग पर चलते कमर्शियल ट्रक",
    badge: "वाहन पूछताछ",
    title: "क्या आपके शिपमेंट के लिए कोई खास वाहन चाहिए?",
    description:
      "लोड, रूट और अपनी समय-सीमा साझा करें। हम उपलब्ध वाहन विकल्पों पर चर्चा करेंगे और आवागमन के लिए सही वाहन चुनने में मदद करेंगे।",
    cta: "अपनी आवश्यकता पर चर्चा करें",
  },
} as const;

export interface FleetEnquiryBandProps {
  lang: Lang;
}

export function FleetEnquiryBand({ lang }: FleetEnquiryBandProps) {
  const t = copy[lang];

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <Image
        src={bandImage}
        alt={t.imageAlt}
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <span className="absolute inset-0 bg-navy/70" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
            {t.badge}
          </span>
          <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {t.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            {t.description}
          </p>
          <div className="mt-9">
            <PrimaryButton href="/contact" icon={<ArrowRight size={18} aria-hidden="true" />}>
              {t.cta}
            </PrimaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default FleetEnquiryBand;

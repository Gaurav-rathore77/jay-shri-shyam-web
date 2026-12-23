import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";
import { FleetCategoryCard } from "./FleetCategoryCard";

const copy = {
  en: {
    eyebrow: "Our Fleet",
    title: "A Fleet Built for Every Transportation Need",
    description:
      "Vehicle options are selected around your consignment, route and schedule — never a one-size-fits-all approach.",
    cta: "Explore Our Fleet",
  },
  hi: {
    eyebrow: "हमारा फ्लीट",
    title: "हर ट्रांसपोर्ट आवश्यकता के लिए तैयार फ्लीट",
    description:
      "वाहन विकल्प आपकी खेप, रूट और शेड्यूल के अनुसार चुने जाते हैं — कभी भी सबके लिए एक ही तरीका नहीं।",
    cta: "हमारा फ्लीट देखें",
  },
} as const;

export interface FleetShowcaseProps {
  lang: Lang;
}

export function FleetShowcase({ lang }: FleetShowcaseProps) {
  const t = copy[lang];
  const { fleetCategories } = getSiteContent(lang);

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
      <span className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          light
          eyebrow={t.eyebrow}
          title={t.title}
          description={t.description}
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fleetCategories.map((category, index) => (
            <FleetCategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <AnimatedSection className="mt-12 text-center">
          <PrimaryButton href="/fleet" icon={<ArrowRight size={18} aria-hidden="true" />}>
            {t.cta}
          </PrimaryButton>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default FleetShowcase;

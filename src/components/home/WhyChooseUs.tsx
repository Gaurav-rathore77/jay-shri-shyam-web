import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";
import { iconMap } from "@/lib/utils";

const copy = {
  en: {
    eyebrow: "Why Choose Us",
    titleLead: "A transport partner built around",
    titleAccent: "your business",
    description:
      "From the first conversation to the final delivery, our focus stays on clear planning, practical solutions and dependable service.",
    paragraph:
      "We combine wide coverage, a versatile fleet and organised operations so that moving goods feels straightforward — wherever they need to go.",
    cta: "Discuss Your Requirement",
  },
  hi: {
    eyebrow: "हमें क्यों चुनें",
    titleLead: "एक ट्रांसपोर्ट पार्टनर, जो आपके",
    titleAccent: "व्यवसाय के आसपास बना है",
    description:
      "पहली बातचीत से लेकर अंतिम डिलीवरी तक, हमारा ध्यान स्पष्ट योजना, व्यावहारिक समाधान और भरोसेमंद सेवा पर रहता है।",
    paragraph:
      "हम व्यापक कवरेज, बहुमुखी फ्लीट और व्यवस्थित संचालन को जोड़ते हैं, ताकि सामान भेजना आसान लगे — चाहे उसे कहीं भी पहुंचाना हो।",
    cta: "अपनी आवश्यकता पर चर्चा करें",
  },
} as const;

export interface WhyChooseUsProps {
  lang: Lang;
}

export function WhyChooseUs({ lang }: WhyChooseUsProps) {
  const t = copy[lang];
  const { whyChooseUs } = getSiteContent(lang);

  return (
    <section className="section-padding bg-mist">
      <div className="container mx-auto grid gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:px-12">
        <AnimatedSection>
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
          <p className="mt-6 text-base leading-relaxed text-slate-600">{t.paragraph}</p>
          <div className="mt-8">
            <PrimaryButton href="/contact" icon={<ArrowRight size={18} aria-hidden="true" />}>
              {t.cta}
            </PrimaryButton>
          </div>
        </AnimatedSection>

        <div className="grid gap-5 sm:grid-cols-2">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <AnimatedSection key={item.title} delay={(index % 4) * 0.07} className="h-full">
                <article className="group h-full rounded-3xl border border-navy/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-orange/30 hover:shadow-card sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10 text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold leading-snug text-navy sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;

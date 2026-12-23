import { ArrowRight, Route, Truck } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";
import { iconMap } from "@/lib/utils";

const copy = {
  en: {
    badge: "Our Approach",
    titleLead: "Clear thinking.",
    titleAccent: "Careful movement.",
    description:
      "We keep the process straightforward — understand the requirement, plan the right movement and stay connected until delivery.",
    chipVehicle: "Right vehicle",
    chipRoute: "Right route",
    cta: "Talk to Our Team",
  },
  hi: {
    badge: "हमारा तरीका",
    titleLead: "स्पष्ट सोच।",
    titleAccent: "सावधानी से आवागमन।",
    description:
      "हम प्रक्रिया सरल रखते हैं — आवश्यकता को समझना, सही आवागमन की योजना बनाना और डिलीवरी तक संपर्क में रहना।",
    chipVehicle: "सही वाहन",
    chipRoute: "सही रूट",
    cta: "हमारी टीम से बात करें",
  },
} as const;

export interface OurApproachProps {
  lang: Lang;
}

export function OurApproach({ lang }: OurApproachProps) {
  const t = copy[lang];
  const { aboutApproach } = getSiteContent(lang);

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto grid gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-stretch lg:gap-14 lg:px-12">
        <AnimatedSection>
          <div className="flex h-full flex-col justify-between rounded-4xl bg-navy-gradient p-9 text-white shadow-card sm:p-11">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                {t.badge}
              </span>
              <h2 className="mt-7 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
                {t.titleLead} <span className="text-gold">{t.titleAccent}</span>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-white/70">
                {t.description}
              </p>
            </div>

            <div className="mt-10 border-t border-white/15 pt-7">
              <div className="flex flex-wrap gap-6 text-sm text-white/70">
                <span className="flex items-center gap-2">
                  <Truck size={17} className="text-gold" aria-hidden="true" />
                  {t.chipVehicle}
                </span>
                <span className="flex items-center gap-2">
                  <Route size={17} className="text-gold" aria-hidden="true" />
                  {t.chipRoute}
                </span>
              </div>
              <div className="mt-6">
                <PrimaryButton
                  href="/contact"
                  icon={<ArrowRight size={18} aria-hidden="true" />}
                >
                  {t.cta}
                </PrimaryButton>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <div className="space-y-5">
          {aboutApproach.map((step, index) => {
            const Icon = iconMap[step.icon];
            return (
              <AnimatedSection key={step.title} delay={index * 0.09}>
                <article className="group flex gap-5 rounded-3xl border border-navy/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-orange/30 hover:shadow-card sm:p-7">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange/10 text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-display text-xs font-extrabold tracking-[0.2em] text-orange-700">
                      0{index + 1}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-navy">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.description}</p>
                  </div>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default OurApproach;

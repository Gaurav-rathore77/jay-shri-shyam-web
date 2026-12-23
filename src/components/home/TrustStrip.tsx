import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { cn, iconMap } from "@/lib/utils";

export interface TrustStripProps {
  lang: Lang;
}

export function TrustStrip({ lang }: TrustStripProps) {
  const { trustItems } = getSiteContent(lang);
  const label = lang === "hi" ? "कंपनी एक नज़र में" : "Company at a glance";

  return (
    <section className="border-b border-navy/5 bg-white py-12 sm:py-14" aria-label={label}>
      <div className="container mx-auto grid grid-cols-2 gap-x-4 gap-y-8 px-5 sm:gap-x-6 sm:gap-y-10 sm:px-8 lg:grid-cols-4 lg:px-12">
        {trustItems.map((item, index) => {
          const Icon = iconMap[item.icon];
          return (
            <AnimatedSection key={item.label} delay={index * 0.08}>
              <div
                className={cn(
                  "flex items-start gap-3 sm:gap-4",
                  index > 0 && "lg:border-l lg:border-navy/10 lg:pl-8",
                )}
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-orange/10 text-orange sm:h-12 sm:w-12">
                  <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold leading-tight tracking-tight text-navy sm:text-2xl">
                    {item.value}
                  </p>
                  <p className="mt-1.5 text-xs font-medium text-slate-600 sm:text-sm">{item.label}</p>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );
}

export default TrustStrip;

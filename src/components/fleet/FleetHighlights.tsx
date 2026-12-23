import { Layers3, Route, Truck } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import type { Lang } from "@/lib/i18n";

const highlightsByLang = {
  en: {
    srOnly: "Fleet highlights",
    items: [
      {
        icon: Truck,
        title: "Vehicle options to match the load",
        description: "Different categories are considered for every consignment and route.",
      },
      {
        icon: Route,
        title: "Planned across India",
        description: "Vehicles are arranged for local, regional and long-distance movement.",
      },
      {
        icon: Layers3,
        title: "Enquiry-led selection",
        description: "Tell us what you are moving and we suggest a suitable vehicle plan.",
      },
    ],
  },
  hi: {
    srOnly: "फ्लीट की मुख्य बातें",
    items: [
      {
        icon: Truck,
        title: "लोड के अनुसार वाहन विकल्प",
        description: "हर खेप और रूट के लिए अलग-अलग श्रेणियों पर विचार किया जाता है।",
      },
      {
        icon: Route,
        title: "पूरे भारत में योजनाबद्ध",
        description: "लोकल, क्षेत्रीय और लंबी दूरी के आवागमन के लिए वाहनों की व्यवस्था की जाती है।",
      },
      {
        icon: Layers3,
        title: "पूछताछ के आधार पर चयन",
        description: "हमें बताएं कि आप क्या भेज रहे हैं और हम उपयुक्त वाहन योजना सुझाएंगे।",
      },
    ],
  },
} as const;

export interface FleetHighlightsProps {
  lang: Lang;
}

export function FleetHighlights({ lang }: FleetHighlightsProps) {
  const content = highlightsByLang[lang];

  return (
    <section className="border-b border-navy/5 bg-white py-12 sm:py-14">
      <h2 className="sr-only">{content.srOnly}</h2>
      <div className="container mx-auto grid gap-8 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
        {content.items.map((item, index) => {
          const Icon = item.icon;
          return (
            <AnimatedSection key={item.title} delay={index * 0.08}>
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange/10 text-orange">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );
}

export default FleetHighlights;

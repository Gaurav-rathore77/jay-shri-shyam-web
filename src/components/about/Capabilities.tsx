import Image from "next/image";
import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";
import { iconMap, imageAlt } from "@/lib/utils";

const copy = {
  en: {
    eyebrow: "Transportation Capabilities",
    titleLead: "What we",
    titleAccent: "move and manage",
    description:
      "A practical mix of transport and support services, planned around what your business ships and where it needs to go.",
  },
  hi: {
    eyebrow: "ट्रांसपोर्ट क्षमताएं",
    titleLead: "हम क्या",
    titleAccent: "भेजते और संभालते हैं",
    description:
      "ट्रांसपोर्ट और सहायता सेवाओं का व्यावहारिक मिश्रण, आपके व्यवसाय के सामान और उसकी मंज़िल के अनुसार तैयार।",
  },
} as const;

export interface CapabilitiesProps {
  lang: Lang;
}

export function Capabilities({ lang }: CapabilitiesProps) {
  const t = copy[lang];
  const { aboutCapabilities } = getSiteContent(lang);

  return (
    <section className="section-padding bg-mist">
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

        <div className="mt-14 grid gap-5 sm:grid-cols-2">
          {aboutCapabilities.map((capability, index) => {
            const Icon = iconMap[capability.icon];
            return (
              <AnimatedSection key={capability.title} delay={(index % 2) * 0.09} className="h-full">
                <article className="group relative h-72 overflow-hidden rounded-3xl border border-navy/10 bg-navy shadow-card transition-all duration-300 hover:-translate-y-1 hover:shadow-lift">
                  <Image
                    src={capability.image}
                    alt={imageAlt(capability.image)}
                    fill
                    sizes="(max-width: 640px) 100vw, 50vw"
                    className="object-cover opacity-80 transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/50 to-transparent" aria-hidden="true" />
                  <div className="absolute inset-x-0 bottom-0 p-7">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur">
                      <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-xl font-bold text-white">{capability.title}</h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-white/75">{capability.description}</p>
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

export default Capabilities;

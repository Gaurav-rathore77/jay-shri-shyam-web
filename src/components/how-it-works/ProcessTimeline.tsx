import Image from "next/image";
import { cn, imageAlt } from "@/lib/utils";
import type { Lang } from "@/lib/i18n";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { getSiteContent } from "@/data/localized";

const copy = {
  en: {
    srOnly: "Six-step transportation process",
    stepLabel: "Step",
    disclaimer:
      "This page explains how we coordinate a transport requirement. It is not an online booking system — to begin, please share your details with our team.",
  },
  hi: {
    srOnly: "छह चरणों की ट्रांसपोर्ट प्रक्रिया",
    stepLabel: "चरण",
    disclaimer:
      "यह पृष्ठ बताता है कि हम एक ट्रांसपोर्ट आवश्यकता का समन्वय कैसे करते हैं। यह ऑनलाइन बुकिंग सिस्टम नहीं है — शुरू करने के लिए कृपया अपनी जानकारी हमारी टीम के साथ साझा करें।",
  },
} as const;

export interface ProcessTimelineProps {
  lang: Lang;
}

export function ProcessTimeline({ lang }: ProcessTimelineProps) {
  const t = copy[lang];
  const { serviceProcess } = getSiteContent(lang);

  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        <h2 className="sr-only">{t.srOnly}</h2>
        <div className="relative">
          <span
            className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px bg-navy/10 lg:left-1/2 lg:top-4 lg:h-[calc(100%-2rem)] lg:-translate-x-1/2"
            aria-hidden="true"
          />

          <ol className="space-y-12 lg:space-y-16">
            {serviceProcess.map((step, index) => {
              const odd = index % 2 === 1;
              return (
                <AnimatedSection
                  key={step.number}
                  as="li"
                  delay={(index % 2) * 0.06}
                  className="relative pl-14 lg:pl-0"
                >
                  <span className="absolute left-0 top-1 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-navy font-display text-xs font-extrabold text-white shadow-soft lg:left-1/2 lg:top-2 lg:-translate-x-1/2">
                    {step.number}
                  </span>

                  <div className="grid gap-6 lg:grid-cols-2 lg:items-center lg:gap-14">
                    <div className={cn(odd ? "lg:order-2" : "lg:order-1")}>
                      <article className="rounded-3xl border border-navy/10 bg-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-card sm:p-9">
                        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
                          {t.stepLabel} {step.number}
                        </p>
                        <h3 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
                          {step.title}
                        </h3>
                        <p className="mt-4 text-base leading-relaxed text-slate-600">
                          {step.description}
                        </p>
                      </article>
                    </div>

                    <div className={cn(odd ? "lg:order-1" : "lg:order-2")}>
                      <div className="relative h-64 overflow-hidden rounded-3xl bg-navy shadow-card sm:h-72">
                        <Image
                          src={step.image}
                          alt={imageAlt(step.image)}
                          fill
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <span className="absolute inset-0 bg-navy/10" aria-hidden="true" />
                        <span className="absolute bottom-4 left-5 rounded-lg bg-white/95 px-3 py-1.5 text-xs font-bold text-navy">
                          {step.title}
                        </span>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              );
            })}
          </ol>
        </div>

        <AnimatedSection className="mt-14">
          <p className="mx-auto max-w-2xl text-center text-sm leading-relaxed text-slate-600">
            {t.disclaimer}
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default ProcessTimeline;

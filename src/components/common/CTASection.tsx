import { ArrowRight, PhoneCall } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { telLink } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";
import { PrimaryButton } from "./PrimaryButton";
import { SecondaryButton } from "./SecondaryButton";

const copy = {
  en: {
    eyebrow: "Let's Get Moving",
    title: "Ready to move your goods with confidence?",
    description:
      "Tell us what you need to transport. Our team will plan the right vehicle, route and timeline for you — anywhere in India.",
    primaryLabel: "Get a Free Quote",
    secondaryLabel: "Call Us Now",
  },
  hi: {
    eyebrow: "चलिए शुरू करें",
    title: "भरोसे के साथ अपना सामान भेजने के लिए तैयार हैं?",
    description:
      "हमें बताएं कि आपको क्या ट्रांसपोर्ट करना है। हमारी टीम आपके लिए सही वाहन, रूट और समय-सीमा की योजना बनाएगी — भारत में कहीं भी।",
    primaryLabel: "मुफ़्त कोटेशन पाएं",
    secondaryLabel: "अभी कॉल करें",
  },
} as const;

export interface CTASectionProps {
  lang?: Lang;
  title?: string;
  description?: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryLabel?: string;
}

export function CTASection({
  lang = "en",
  title,
  description,
  primaryHref = "/contact",
  primaryLabel,
  secondaryLabel,
}: CTASectionProps) {
  const t = copy[lang];

  return (
    <section className="relative overflow-hidden bg-navy-gradient py-20 sm:py-24">
      <span className="pointer-events-none absolute -left-24 -top-32 h-96 w-96 rounded-full border border-white/5" aria-hidden="true" />
      <span className="pointer-events-none absolute -left-10 -top-20 h-72 w-72 rounded-full border border-white/5" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-40 right-0 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 h-1 bg-logo-gradient" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
            {t.eyebrow}
          </span>
          <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-[2.75rem]">
            {title ?? t.title}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {description ?? t.description}
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PrimaryButton href={primaryHref} icon={<ArrowRight size={18} aria-hidden="true" />}>
              {primaryLabel ?? t.primaryLabel}
            </PrimaryButton>
            <SecondaryButton
              href={telLink(siteConfig.phones[0])}
              external
              light
              icon={<PhoneCall size={17} aria-hidden="true" />}
            >
              {secondaryLabel ?? t.secondaryLabel}
            </SecondaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default CTASection;

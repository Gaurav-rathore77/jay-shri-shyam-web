import { ArrowRight, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SecondaryButton } from "@/components/common/SecondaryButton";
import type { Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/utils";

const copy = {
  en: {
    eyebrow: "Let's Work Together",
    title: "Looking for a Reliable Transport Partner?",
    description:
      "Let's discuss your transportation requirements and find the right logistics solution.",
    primary: "Contact Our Team",
    whatsapp: "WhatsApp Us",
    whatsappMessage: "Hello! I'd like to discuss a transport requirement.",
  },
  hi: {
    eyebrow: "आइए साथ मिलकर काम करें",
    title: "भरोसेमंद ट्रांसपोर्ट पार्टनर की तलाश में हैं?",
    description:
      "आइए आपकी ट्रांसपोर्ट आवश्यकताओं पर चर्चा करें और सही लॉजिस्टिक्स समाधान खोजें।",
    primary: "हमारी टीम से संपर्क करें",
    whatsapp: "WhatsApp करें",
    whatsappMessage: "नमस्ते! मुझे एक ट्रांसपोर्ट आवश्यकता पर चर्चा करनी है।",
  },
} as const;

export interface HomeCTAProps {
  lang: Lang;
}

export function HomeCTA({ lang }: HomeCTAProps) {
  const t = copy[lang];

  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
      <span className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-orange via-gold to-green" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-32 -right-28 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedSection className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              {t.eyebrow}
            </span>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
              {t.title}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              {t.description}
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:shrink-0">
            <PrimaryButton href="/contact" icon={<ArrowRight size={18} aria-hidden="true" />}>
              {t.primary}
            </PrimaryButton>
            <SecondaryButton
              href={whatsappLink(t.whatsappMessage)}
              external
              light
              icon={<MessageCircle size={17} aria-hidden="true" />}
            >
              {t.whatsapp}
            </SecondaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default HomeCTA;

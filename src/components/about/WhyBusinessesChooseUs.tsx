import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { SecondaryButton } from "@/components/common/SecondaryButton";
import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";
import { whatsappLink } from "@/lib/utils";

const chooseImage = "/images/india/india-truck-closeup.jpg";

const copy = {
  en: {
    badge: "Why Businesses Choose Us",
    titleLead: "A transport partner you can",
    titleAccent: "rely on",
    description:
      "Businesses work with us because we make transport straightforward — practical planning, suitable vehicles and communication that does not go quiet mid-journey.",
    imageAlt: "Front view of a decorated Indian commercial truck",
    whatsappMessage: "Hello! I'd like to know more about your transport services.",
    whatsappCta: "Talk to Us on WhatsApp",
    badgeTitle: "Customer-focused operations",
    badgeSubtitle: "Every requirement handled with care",
  },
  hi: {
    badge: "व्यवसाय हमें क्यों चुनते हैं",
    titleLead: "एक ट्रांसपोर्ट पार्टनर जिस पर आप",
    titleAccent: "भरोसा कर सकते हैं",
    description:
      "व्यवसाय हमारे साथ काम करते हैं क्योंकि हम ट्रांसपोर्ट को आसान बनाते हैं — व्यावहारिक योजना, उपयुक्त वाहन और ऐसा संवाद जो यात्रा के बीच में खामोश नहीं होता।",
    imageAlt: "सजे-धजे भारतीय कमर्शियल ट्रक का सामने का दृश्य",
    whatsappMessage: "नमस्ते! मुझे आपकी ट्रांसपोर्ट सेवाओं के बारे में अधिक जानकारी चाहिए।",
    whatsappCta: "WhatsApp पर हमसे बात करें",
    badgeTitle: "ग्राहक-केंद्रित संचालन",
    badgeSubtitle: "हर आवश्यकता की सावधानी से देखभाल",
  },
} as const;

export interface WhyBusinessesChooseUsProps {
  lang: Lang;
}

export function WhyBusinessesChooseUs({ lang }: WhyBusinessesChooseUsProps) {
  const t = copy[lang];
  const { whyChooseUs } = getSiteContent(lang);

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <span className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container relative mx-auto grid gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
            {t.badge}
          </span>
          <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            {t.titleLead} <span className="text-gold">{t.titleAccent}</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
            {t.description}
          </p>

          <ul className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <li key={item.title} className="flex items-start gap-3 text-sm text-white/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {item.title}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <SecondaryButton
              href={whatsappLink(t.whatsappMessage)}
              external
              light
              icon={<MessageCircle size={17} aria-hidden="true" />}
            >
              {t.whatsappCta}
            </SecondaryButton>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} direction="left">
          <div className="relative mx-auto max-w-xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10 shadow-lift">
              <Image
                src={chooseImage}
                alt={t.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-navy/20" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-6 left-4 rounded-2xl bg-white px-5 py-4 text-navy shadow-lift sm:left-6">
              <p className="font-display text-sm font-extrabold">{t.badgeTitle}</p>
              <p className="mt-1 text-xs text-slate-600">{t.badgeSubtitle}</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default WhyBusinessesChooseUs;

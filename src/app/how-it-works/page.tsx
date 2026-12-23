import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { ProcessTimeline } from "@/components/how-it-works/ProcessTimeline";
import { getLang } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "How It Works",
  description:
    "Understand how JAY SHRI SHYAM TRANSPORT plans and coordinates transportation from enquiry to delivery.",
  path: "/how-it-works",
  keywords: ["transport enquiry process", "how logistics transport works"],
});

const copy = {
  en: {
    eyebrow: "How It Works",
    title: "Transportation Made Simple",
    description:
      "A clear, six-step explanation of how we plan, coordinate and complete a transportation requirement — from the first conversation to delivery.",
    ctaTitle: "Ready to arrange your next transport?",
    ctaDescription:
      "Share your pickup point, destination and material details. We will discuss vehicle options and transportation charges with you.",
    ctaLabel: "Discuss Your Requirement",
  },
  hi: {
    eyebrow: "कैसे काम करता है",
    title: "ट्रांसपोर्ट, अब आसान",
    description:
      "छह चरणों में स्पष्ट जानकारी कि हम पहली बातचीत से लेकर डिलीवरी तक एक ट्रांसपोर्ट आवश्यकता की योजना, समन्वय और पूर्ति कैसे करते हैं।",
    ctaTitle: "क्या आप अपना अगला ट्रांसपोर्ट तय करने के लिए तैयार हैं?",
    ctaDescription:
      "अपना पिकअप स्थान, गंतव्य और सामग्री का विवरण साझा करें। हम आपके साथ वाहन विकल्पों और ट्रांसपोर्ट शुल्क पर चर्चा करेंगे।",
    ctaLabel: "अपनी आवश्यकता पर चर्चा करें",
  },
} as const;

export default async function HowItWorksPage() {
  const lang = await getLang();
  const t = copy[lang];

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        path="/how-it-works"
        title={t.title}
        description={t.description}
      />

      <ProcessTimeline lang={lang} />

      <CTASection
        lang={lang}
        title={t.ctaTitle}
        description={t.ctaDescription}
        primaryLabel={t.ctaLabel}
      />
    </>
  );
}

import { Capabilities } from "@/components/about/Capabilities";
import { CompanyOverview } from "@/components/about/CompanyOverview";
import { OurApproach } from "@/components/about/OurApproach";
import { WhyBusinessesChooseUs } from "@/components/about/WhyBusinessesChooseUs";
import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { getLang } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn how JAY SHRI SHYAM TRANSPORT connects businesses across India with reliable transportation and customer-focused logistics.",
  path: "/about",
  keywords: ["transport company in Delhi", "logistics services in India", "all India transport service"],
});

const copy = {
  en: {
    eyebrow: "About Us",
    title: "Connecting India Through Reliable Transportation",
    description:
      "From our base in Mundka, Delhi, we move goods across the country with a 500+ vehicle fleet, practical planning and a customer-focused approach.",
    ctaTitle: "Let's plan your next movement.",
    ctaDescription:
      "Share your transportation requirement and we will put together a practical plan with the right vehicle and route.",
  },
  hi: {
    eyebrow: "हमारे बारे में",
    title: "भरोसेमंद ट्रांसपोर्ट के साथ पूरे भारत को जोड़ना",
    description:
      "मुंडका, दिल्ली स्थित अपने बेस से हम 500+ वाहनों के फ्लीट, व्यावहारिक योजना और ग्राहक-केंद्रित तरीके के साथ देशभर में सामान पहुंचाते हैं।",
    ctaTitle: "आइए आपके अगले शिपमेंट की योजना बनाएं।",
    ctaDescription:
      "अपनी ट्रांसपोर्ट आवश्यकता साझा करें और हम सही वाहन और रूट के साथ एक व्यावहारिक योजना तैयार करेंगे।",
  },
} as const;

export default async function AboutPage() {
  const lang = await getLang();
  const t = copy[lang];

  return (
    <>
      <PageHero
        lang={lang}
        eyebrow={t.eyebrow}
        path="/about"
        title={t.title}
        description={t.description}
      />
      <CompanyOverview lang={lang} />
      <OurApproach lang={lang} />
      <Capabilities lang={lang} />
      <WhyBusinessesChooseUs lang={lang} />
      <CTASection
        lang={lang}
        title={t.ctaTitle}
        description={t.ctaDescription}
      />
    </>
  );
}

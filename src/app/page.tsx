import { AboutIntro } from "@/components/home/AboutIntro";
import { FleetShowcase } from "@/components/home/FleetShowcase";
import { HeroSection } from "@/components/home/HeroSection";
import { HomeCTA } from "@/components/home/HomeCTA";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ServicesSection } from "@/components/home/ServicesSection";
import { TrustStrip } from "@/components/home/TrustStrip";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { getLang } from "@/lib/i18n";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Transport & Logistics Across India",
  description:
    "Reliable transportation, fleet solutions and logistics services connecting businesses across India.",
  path: "/",
  absoluteTitle: true,
  keywords: [
    "transport service in Delhi",
    "all India transport service",
    "goods transportation services",
    "truck transportation",
    "logistics services in India",
  ],
});

export default async function HomePage() {
  const lang = await getLang();

  return (
    <>
      <HeroSection lang={lang} />
      <TrustStrip lang={lang} />
      <AboutIntro lang={lang} />
      <ServicesSection lang={lang} />
      <FleetShowcase lang={lang} />
      <WhyChooseUs lang={lang} />
      <HowItWorks lang={lang} />
      <HomeCTA lang={lang} />
    </>
  );
}

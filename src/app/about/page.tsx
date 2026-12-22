import { Capabilities } from "@/components/about/Capabilities";
import { CompanyOverview } from "@/components/about/CompanyOverview";
import { OurApproach } from "@/components/about/OurApproach";
import { WhyBusinessesChooseUs } from "@/components/about/WhyBusinessesChooseUs";
import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "About Us",
  description:
    "Learn how JAI SIYA RAM TRANSPORT SERVICE connects businesses across India with reliable transportation and customer-focused logistics.",
  path: "/about",
  keywords: ["transport company in Delhi", "logistics services in India", "all India transport service"],
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        path="/about"
        title="Connecting India Through Reliable Transportation"
        description="From our base in Mundka, Delhi, we move goods across the country with a 500+ vehicle fleet, practical planning and a customer-focused approach."
      />
      <CompanyOverview />
      <OurApproach />
      <Capabilities />
      <WhyBusinessesChooseUs />
      <CTASection
        title="Let's plan your next movement."
        description="Share your transportation requirement and we will put together a practical plan with the right vehicle and route."
      />
    </>
  );
}

import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { ProcessTimeline } from "@/components/how-it-works/ProcessTimeline";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "How It Works",
  description:
    "Understand how JAI SIYA RAM TRANSPORT SERVICE plans and coordinates transportation from enquiry to delivery.",
  path: "/how-it-works",
  keywords: ["transport enquiry process", "how logistics transport works"],
});

export default function HowItWorksPage() {
  return (
    <>
      <PageHero
        eyebrow="How It Works"
        path="/how-it-works"
        title="Transportation Made Simple"
        description="A clear, six-step explanation of how we plan, coordinate and complete a transportation requirement — from the first conversation to delivery."
      />

      <ProcessTimeline />

      <CTASection
        title="Ready to arrange your next transport?"
        description="Share your pickup point, destination and material details. We will discuss vehicle options and transportation charges with you."
        primaryLabel="Discuss Your Requirement"
      />
    </>
  );
}

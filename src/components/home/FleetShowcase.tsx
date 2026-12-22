import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { fleetCategories } from "@/data/site";
import { FleetCategoryCard } from "./FleetCategoryCard";

export function FleetShowcase() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
      <span className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          light
          eyebrow="Our Fleet"
          title="A Fleet Built for Every Transportation Need"
          description="Vehicle options are selected around your consignment, route and schedule — never a one-size-fits-all approach."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {fleetCategories.map((category, index) => (
            <FleetCategoryCard key={category.id} category={category} index={index} />
          ))}
        </div>

        <AnimatedSection className="mt-12 text-center">
          <PrimaryButton href="/fleet" icon={<ArrowRight size={18} aria-hidden="true" />}>
            Explore Our Fleet
          </PrimaryButton>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default FleetShowcase;

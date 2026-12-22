import { SectionHeading } from "@/components/common/SectionHeading";
import { homeServices } from "@/data/site";
import { HomeServiceCard } from "./HomeServiceCard";

export function ServicesSection() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="Our Services"
          title={<>Transport solutions for <span className="text-orange-600">every business need</span></>}
          description="Practical, well-coordinated services built around the way your business moves goods."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeServices.map((service, index) => (
            <HomeServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;

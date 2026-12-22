import { CTASection } from "@/components/common/CTASection";
import { PageHero } from "@/components/common/PageHero";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceDetailRow } from "@/components/services/ServiceDetailRow";
import { ServicesQuickIndex } from "@/components/services/ServicesQuickIndex";
import { detailServices } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Our Services",
  description:
    "Explore goods transportation, full truck loads, packers and movers, shifting, local and intercity transport services across India.",
  path: "/services",
  keywords: [
    "goods transportation services",
    "truck transportation",
    "packers and movers",
    "commercial transportation",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        path="/services"
        title="Transport Services Built Around Your Business"
        description="From local deliveries to intercity freight and complete shifting support, we provide practical transport solutions backed by a 500+ vehicle fleet and all-India reach."
      />

      <ServicesQuickIndex />

      <section className="section-padding bg-mist">
        <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="What We Offer"
            title={<>Detailed services for <span className="text-orange-600">every kind of movement</span></>}
            description="Each service is planned around the consignment, the route and your delivery timeline — with clear support from enquiry to arrival."
          />

          <div className="mt-14 space-y-8">
            {detailServices.map((service, index) => (
              <ServiceDetailRow key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need help choosing the right service?"
        description="Tell us what you are moving and where it needs to go. We will suggest the most suitable transport option and share a clear quote."
        primaryLabel="Enquire Now"
      />
    </>
  );
}

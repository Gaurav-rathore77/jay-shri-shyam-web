import { SectionHeading } from "@/components/common/SectionHeading";
import { PageHero } from "@/components/common/PageHero";
import { FleetEnquiryBand } from "@/components/fleet/FleetEnquiryBand";
import { FleetHighlights } from "@/components/fleet/FleetHighlights";
import { FleetTypeCard } from "@/components/fleet/FleetTypeCard";
import { fleetTypes } from "@/data/site";
import { createMetadata } from "@/lib/metadata";

export const metadata = createMetadata({
  title: "Our Fleet",
  description:
    "Explore the vehicle categories available with JAI SIYA RAM TRANSPORT SERVICE for transportation across India.",
  path: "/fleet",
  keywords: ["truck transportation", "commercial transportation", "transport fleet India"],
});

export default function FleetPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Fleet"
        path="/fleet"
        title="Transportation Vehicles for Every Requirement"
        description="From pickups for smaller consignments to heavy and specialized vehicles for larger freight, we plan vehicle selection around what you need to move."
      />

      <FleetHighlights />

      <section className="section-padding bg-mist">
        <div className="container mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
          <SectionHeading
            eyebrow="Vehicle Categories"
            title={<>The right transport for <span className="text-orange-600">your consignment</span></>}
            description="Explore the types of vehicles we arrange, along with the kinds of movements they are commonly used for."
          />

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {fleetTypes.map((vehicle, index) => (
              <FleetTypeCard key={vehicle.id} vehicle={vehicle} index={index} />
            ))}
          </div>
        </div>
      </section>

      <FleetEnquiryBand />
    </>
  );
}

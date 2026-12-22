import Image from "next/image";
import { Globe2, Layers3, MapPin, Truck } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { SectionHeading } from "@/components/common/SectionHeading";

const overviewImage =
  "https://images.unsplash.com/photo-1492168732976-2676c584c675?auto=format&fit=crop&w=1300&q=80";

const facts = [
  { value: "500+", label: "Fleet Vehicles", icon: Truck },
  { value: "All India", label: "Service Coverage", icon: Globe2 },
  { value: "Multiple", label: "Transport Solutions", icon: Layers3 },
  { value: "Mundka", label: "Delhi Base", icon: MapPin },
];

export function CompanyOverview() {
  return (
    <section className="section-padding overflow-hidden bg-mist">
      <div className="container mx-auto grid gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <AnimatedSection>
          <div className="relative mx-auto max-w-xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white bg-white shadow-card">
              <Image
                src={overviewImage}
                alt="Commercial transport vehicles parked at a logistics yard"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-navy/10" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-6 -right-2 flex items-center gap-3 rounded-2xl bg-navy px-5 py-4 text-white shadow-lift sm:-right-6">
              <MapPin size={19} className="text-orange" aria-hidden="true" />
              <div>
                <p className="text-sm font-bold">Mundka, Delhi</p>
                <p className="text-xs text-white/60">Serving all of India</p>
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} direction="left">
          <SectionHeading
            align="left"
            eyebrow="Company Overview"
            title={<>Built around <span className="text-orange-600">dependable movement</span></>}
            description="JAI SIYA RAM TRANSPORT SERVICE is a transport and logistics company based in Mundka, Delhi, focused on moving goods safely and on schedule."
          />
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            Our work covers goods transportation, full truck loads, shifting support and
            vehicle-and-load planning for businesses across India. Every requirement is
            handled with a clear plan, suitable transport and steady communication.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            With a fleet capacity of over 500 vehicles and all-India service coverage, we
            bring scale to each shipment while keeping our operations customer-focused and
            easy to work with.
          </p>

          <div className="mt-9 grid grid-cols-2 gap-4">
            {facts.map((fact) => {
              const Icon = fact.icon;
              return (
                <div
                  key={fact.label}
                  className="rounded-2xl border border-navy/10 bg-white p-5 shadow-soft"
                >
                  <Icon size={21} className="text-orange" aria-hidden="true" />
                  <p className="mt-3 font-display text-lg font-extrabold text-navy">{fact.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-600">{fact.label}</p>
                </div>
              );
            })}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default CompanyOverview;

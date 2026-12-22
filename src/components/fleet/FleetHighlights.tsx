import { Layers3, Route, Truck } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";

const highlights = [
  {
    icon: Truck,
    title: "Vehicle options to match the load",
    description: "Different categories are considered for every consignment and route.",
  },
  {
    icon: Route,
    title: "Planned across India",
    description: "Vehicles are arranged for local, regional and long-distance movement.",
  },
  {
    icon: Layers3,
    title: "Enquiry-led selection",
    description: "Tell us what you are moving and we suggest a suitable vehicle plan.",
  },
];

export function FleetHighlights() {
  return (
    <section className="border-b border-navy/5 bg-white py-12 sm:py-14">
      <h2 className="sr-only">Fleet highlights</h2>
      <div className="container mx-auto grid gap-8 px-5 sm:grid-cols-3 sm:px-8 lg:px-12">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <AnimatedSection key={item.title} delay={index * 0.08}>
              <div className="flex items-start gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-orange/10 text-orange">
                  <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-navy">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              </div>
            </AnimatedSection>
          );
        })}
      </div>
    </section>
  );
}

export default FleetHighlights;

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";

const bandImage =
  "https://images.unsplash.com/photo-1492168732976-2676c584c675?auto=format&fit=crop&w=1600&q=80";

export function FleetEnquiryBand() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <Image
        src={bandImage}
        alt="Fleet of commercial vehicles at a logistics yard"
        fill
        sizes="100vw"
        className="object-cover opacity-25"
      />
      <span className="absolute inset-0 bg-navy/70" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedSection className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Vehicle Enquiry
          </span>
          <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            Need a specific vehicle for your shipment?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">
            Share the load, the route and your timeline. We will discuss the available
            vehicle options and help you choose the right one for the movement.
          </p>
          <div className="mt-9">
            <PrimaryButton href="/contact" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Discuss Your Requirement
            </PrimaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default FleetEnquiryBand;

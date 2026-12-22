import Image from "next/image";
import { ArrowRight, MapPin } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SectionHeading } from "@/components/common/SectionHeading";

const mainImage =
  "https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&w=1200&q=80";
const detailImage =
  "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=700&q=80";

export function AboutIntro() {
  return (
    <section className="section-padding overflow-hidden bg-mist">
      <div className="container mx-auto grid gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <AnimatedSection className="relative">
          <div className="relative mx-auto max-w-xl pb-14 pr-6 sm:pb-16 sm:pr-10">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border border-white bg-white shadow-card">
              <Image
                src={mainImage}
                alt="Commercial freight truck on the highway"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="absolute -bottom-1 right-0 h-36 w-36 overflow-hidden rounded-3xl border-4 border-mist bg-white shadow-lift sm:h-48 sm:w-48">
              <Image
                src={detailImage}
                alt="Organised warehouse and dispatch operations"
                fill
                sizes="200px"
                className="object-cover"
              />
            </div>

            <div className="absolute -top-4 left-4 flex items-center gap-2 rounded-xl bg-navy px-4 py-3 text-white shadow-lift sm:left-6">
              <MapPin size={16} className="text-orange" aria-hidden="true" />
              <span className="text-xs font-bold">Mundka, Delhi</span>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} direction="left">
          <SectionHeading
            align="left"
            eyebrow="About Us"
            title="Your Trusted Partner in Transportation & Logistics"
            description="We move goods with care, planning and dependable follow-through — from local pickups to long-distance freight across India."
          />
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            Our transportation and logistics services cover the movement of everyday goods,
            full truck loads, business shifting and intercity deliveries. Each requirement is
            handled with a clear plan and the right vehicle for the load.
          </p>
          <p className="mt-4 text-base leading-relaxed text-slate-600">
            With a fleet of over 500 vehicles and an all-India operating reach, we bring
            scale to every shipment while keeping service personal, organised and reliable.
          </p>
          <div className="mt-9">
            <PrimaryButton href="/about" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Discover Our Company
            </PrimaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default AboutIntro;

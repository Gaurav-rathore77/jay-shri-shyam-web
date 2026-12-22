import Image from "next/image";
import { ArrowRight, MapPin, Truck } from "lucide-react";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SecondaryButton } from "@/components/common/SecondaryButton";

const heroImage = "/images/hero-truck.jpg";

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[640px] items-center overflow-hidden bg-navy text-white sm:min-h-[720px] lg:min-h-[780px]">
      <Image
        src={heroImage}
        alt="Freight truck travelling on a mountain highway"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[58%_center]"
      />
      <div className="absolute inset-0 bg-navy/70" aria-hidden="true" />
      <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/75 to-navy/25" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-1.5 bg-logo-gradient" aria-hidden="true" />

      <div className="container relative mx-auto w-full px-5 py-20 sm:px-8 lg:px-12">
        <div className="max-w-3xl">
          <span className="hero-rise hero-rise-pill inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold/10 px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-gold backdrop-blur-sm sm:text-xs sm:tracking-[0.2em]">
            Jay Shri Shyam Transport • Mundka
          </span>

          <h1 className="hero-rise hero-rise-title mt-7 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl xl:text-[4.25rem]">
            Moving Businesses Forward.{" "}
            <span className="text-gold">Across Every Mile.</span>
          </h1>

          <p className="hero-rise hero-rise-copy mt-7 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
            Reliable transportation, fleet solutions and logistics services connecting
            businesses across India.
          </p>

          <div className="hero-rise hero-rise-actions mt-9 flex flex-col gap-4 sm:flex-row">
            <PrimaryButton href="/contact" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Get a Transport Quote
            </PrimaryButton>
            <SecondaryButton href="/services" light icon={<Truck size={17} aria-hidden="true" />}>
              Explore Our Services
            </SecondaryButton>
          </div>

          <div className="hero-fade mt-12 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-white/15 pt-6 text-sm text-white/65">
            <span className="flex items-center gap-2">
              <MapPin size={16} className="text-gold" aria-hidden="true" />
              Mundka, Delhi
            </span>
            <span className="flex items-center gap-2">
              <Truck size={16} className="text-gold" aria-hidden="true" />
              500+ Vehicles
            </span>
            <span>Serving All India</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

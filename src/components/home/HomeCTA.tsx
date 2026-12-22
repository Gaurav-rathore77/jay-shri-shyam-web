import { ArrowRight, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SecondaryButton } from "@/components/common/SecondaryButton";
import { whatsappLink } from "@/lib/utils";

export function HomeCTA() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-20 text-white sm:py-24">
      <span className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <span className="absolute inset-y-0 left-0 w-1.5 bg-gradient-to-b from-orange via-gold to-green" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-28 -bottom-32 h-96 w-96 rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedSection className="flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
              Let&apos;s Work Together
            </span>
            <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-[2.6rem]">
              Looking for a Reliable Transport Partner?
            </h2>
            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Let&apos;s discuss your transportation requirements and find the right logistics solution.
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row lg:shrink-0">
            <PrimaryButton href="/contact" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Contact Our Team
            </PrimaryButton>
            <SecondaryButton
              href={whatsappLink("Hello! I'd like to discuss a transport requirement.")}
              external
              light
              icon={<MessageCircle size={17} aria-hidden="true" />}
            >
              WhatsApp Us
            </SecondaryButton>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default HomeCTA;

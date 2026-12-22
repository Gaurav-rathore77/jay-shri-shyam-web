import Image from "next/image";
import { Check, MessageCircle } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { SecondaryButton } from "@/components/common/SecondaryButton";
import { whyChooseUs } from "@/data/site";
import { whatsappLink } from "@/lib/utils";

const chooseImage =
  "https://images.unsplash.com/photo-1586191552932-5ac04df1d88d?auto=format&fit=crop&w=1100&q=80";

export function WhyBusinessesChooseUs() {
  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24">
      <span className="grid-pattern pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />

      <div className="container relative mx-auto grid gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:px-12">
        <AnimatedSection>
          <span className="inline-flex items-center gap-2 rounded-full border border-orange/40 bg-orange/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-orange">
            Why Businesses Choose Us
          </span>
          <h2 className="mt-6 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">
            A transport partner you can <span className="text-orange">rely on</span>
          </h2>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/70">
            Businesses work with us because we make transport straightforward — practical
            planning, suitable vehicles and communication that does not go quiet mid-journey.
          </p>

          <ul className="mt-9 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <li key={item.title} className="flex items-start gap-3 text-sm text-white/85">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange/15 text-orange">
                  <Check size={14} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {item.title}
              </li>
            ))}
          </ul>

          <div className="mt-10">
            <SecondaryButton
              href={whatsappLink("Hello! I'd like to know more about your transport services.")}
              external
              light
              icon={<MessageCircle size={17} aria-hidden="true" />}
            >
              Talk to Us on WhatsApp
            </SecondaryButton>
          </div>
        </AnimatedSection>

        <AnimatedSection delay={0.12} direction="left">
          <div className="relative mx-auto max-w-xl">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/10 shadow-lift">
              <Image
                src={chooseImage}
                alt="Heavy commercial truck ready for transport"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-navy/20" aria-hidden="true" />
            </div>
            <div className="absolute -bottom-6 left-4 rounded-2xl bg-white px-5 py-4 text-navy shadow-lift sm:left-6">
              <p className="font-display text-sm font-extrabold">Customer-focused operations</p>
              <p className="mt-1 text-xs text-slate-600">Every requirement handled with care</p>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

export default WhyBusinessesChooseUs;

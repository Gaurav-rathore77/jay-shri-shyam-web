import { SectionHeading } from "@/components/common/SectionHeading";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { processSteps } from "@/data/site";

export function HowItWorks() {
  return (
    <section className="section-padding bg-white">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <SectionHeading
          eyebrow="How It Works"
          title={<>A clear process from <span className="text-orange-600">start to finish</span></>}
          description="Five simple steps that keep your transport plan transparent and easy to follow."
        />

        <div className="relative mt-16">
          {/* Timeline line: vertical on mobile, horizontal on desktop */}
          <span
            className="absolute left-5 top-2 h-[calc(100%-1rem)] w-px bg-navy/10 lg:left-0 lg:top-5 lg:h-px lg:w-full"
            aria-hidden="true"
          />

          <ol className="grid gap-10 lg:grid-cols-5 lg:gap-5">
            {processSteps.map((step, index) => (
              <AnimatedSection
                key={step.number}
                as="li"
                delay={index * 0.08}
                className="relative pl-14 lg:pl-0 lg:pt-12"
              >
                <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full border-4 border-white bg-navy font-display text-xs font-extrabold text-white shadow-soft lg:top-0">
                  {step.number}
                </span>
                <h3 className="font-display text-base font-bold leading-snug text-navy">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export default HowItWorks;

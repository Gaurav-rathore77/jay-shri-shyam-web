import { ArrowRight } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import { PrimaryButton } from "@/components/common/PrimaryButton";
import { SectionHeading } from "@/components/common/SectionHeading";
import { whyChooseUs } from "@/data/site";
import { iconMap } from "@/lib/utils";

export function WhyChooseUs() {
  return (
    <section className="section-padding bg-mist">
      <div className="container mx-auto grid gap-12 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-start lg:gap-16 lg:px-12">
        <AnimatedSection>
          <SectionHeading
            align="left"
            eyebrow="Why Choose Us"
            title={<>A transport partner built around <span className="text-orange-600">your business</span></>}
            description="From the first conversation to the final delivery, our focus stays on clear planning, practical solutions and dependable service."
          />
          <p className="mt-6 text-base leading-relaxed text-slate-600">
            We combine wide coverage, a versatile fleet and organised operations so that
            moving goods feels straightforward — wherever they need to go.
          </p>
          <div className="mt-8">
            <PrimaryButton href="/contact" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Discuss Your Requirement
            </PrimaryButton>
          </div>
        </AnimatedSection>

        <div className="grid gap-5 sm:grid-cols-2">
          {whyChooseUs.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <AnimatedSection key={item.title} delay={(index % 4) * 0.07} className="h-full">
                <article className="group h-full rounded-3xl border border-navy/10 bg-white p-6 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:border-orange/30 hover:shadow-card sm:p-7">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10 text-orange transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
                    <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 font-display text-base font-bold leading-snug text-navy sm:text-lg">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </article>
              </AnimatedSection>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;

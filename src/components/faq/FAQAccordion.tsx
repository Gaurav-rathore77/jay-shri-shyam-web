"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AnimatedSection } from "@/components/common/AnimatedSection";
import type { FAQItem } from "@/data/site";
import { cn } from "@/lib/utils";

export interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const open = openIndex === index;
        return (
          <AnimatedSection key={item.question} delay={(index % 4) * 0.05}>
            <div
              className={cn(
                "overflow-hidden rounded-3xl border bg-white shadow-soft transition-all duration-300",
                open ? "border-orange/30 shadow-card" : "border-navy/10",
              )}
            >
              <h3>
                <button
                  type="button"
                  id={`faq-button-${index}`}
                  aria-expanded={open}
                  aria-controls={`faq-panel-${index}`}
                  onClick={() => setOpenIndex(open ? null : index)}
                  className="flex w-full items-center justify-between gap-4 p-6 text-left sm:p-7"
                >
                  <span className="flex items-start gap-4">
                    <span
                      className="mt-0.5 font-display text-xs font-extrabold tracking-wider text-orange-700"
                      aria-hidden="true"
                    >
                      0{index + 1}
                    </span>
                    <span className="font-display text-base font-bold leading-snug text-navy sm:text-lg">
                      {item.question}
                    </span>
                  </span>
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-mist text-orange transition-all duration-300",
                      open && "rotate-45 bg-orange text-white",
                    )}
                    aria-hidden="true"
                  >
                    <Plus size={18} />
                  </span>
                </button>
              </h3>

              <div
                id={`faq-panel-${index}`}
                role="region"
                aria-labelledby={`faq-button-${index}`}
                className={cn(
                  "grid transition-all duration-300 ease-out",
                  open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                )}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-6 pl-14 text-sm leading-relaxed text-slate-600 sm:px-7 sm:pb-7 sm:pl-16">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          </AnimatedSection>
        );
      })}
    </div>
  );
}

export default FAQAccordion;

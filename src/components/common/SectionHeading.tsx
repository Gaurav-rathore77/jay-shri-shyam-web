import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";

export interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  description?: string;
  align?: "left" | "center";
  className?: string;
  light?: boolean;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
  light = false,
}: SectionHeadingProps) {
  const isCentered = align === "center";

  return (
    <AnimatedSection
      className={cn(
        "max-w-3xl",
        isCentered && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow ? (
        <div
          className={cn(
            "mb-5 flex items-center gap-3",
            isCentered && "justify-center",
          )}
        >
          <span className={cn("h-[3px] w-9 rounded-full", light ? "bg-gold" : "bg-orange")} aria-hidden="true" />
          <span
            className={cn(
              "text-xs font-bold uppercase tracking-[0.22em]",
              light ? "text-gold" : "text-orange-700",
            )}
          >
            {eyebrow}
          </span>
        </div>
      ) : null}

      <h2
        className={cn(
          "font-display text-3xl font-extrabold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]",
          light ? "text-white" : "text-navy",
        )}
      >
        {title}
      </h2>

      {description ? (
        <p
          className={cn(
            "mt-5 text-base leading-relaxed sm:text-lg",
            light ? "text-white/70" : "text-slate-600",
          )}
        >
          {description}
        </p>
      ) : null}
    </AnimatedSection>
  );
}

export default SectionHeading;

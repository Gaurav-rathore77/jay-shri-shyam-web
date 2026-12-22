import { ArrowRight, MapPin, Truck } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { siteConfig } from "@/data/site";
import { siteUrl } from "@/lib/metadata";
import { cn } from "@/lib/utils";
import { AnimatedSection } from "./AnimatedSection";

export interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  path?: string;
  className?: string;
  children?: ReactNode;
}

export function PageHero({ eyebrow, title, description, path, className, children }: PageHeroProps) {
  const breadcrumbData = path
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${siteUrl}/` },
          { "@type": "ListItem", position: 2, name: eyebrow, item: `${siteUrl}${path}` },
        ],
      }
    : null;

  return (
    <section className={cn("relative overflow-hidden bg-navy-gradient py-16 text-white sm:py-20 lg:py-24", className)}>
      {breadcrumbData ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbData).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      <span className="grid-pattern pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <span className="pointer-events-none absolute -right-24 -top-36 h-[28rem] w-[28rem] rounded-full bg-gold/10 blur-3xl" aria-hidden="true" />
      <span className="absolute inset-x-0 bottom-0 h-1 bg-logo-gradient" aria-hidden="true" />

      <div className="container relative mx-auto px-5 sm:px-8 lg:px-12">
        <AnimatedSection className="max-w-3xl">
          <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-semibold">
            <Link href="/" className="flex items-center gap-1.5 text-white/55 transition-colors hover:text-gold">
              Home
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <span className="text-gold">{eyebrow}</span>
          </div>

          <span className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-gold/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-gold">
            {eyebrow}
          </span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80">
              <MapPin size={14} className="text-gold" aria-hidden="true" />
              {siteConfig.coverage} Service
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-white/80">
              <Truck size={14} className="text-gold" aria-hidden="true" />
              {siteConfig.fleetSize}
            </span>
          </div>

          {children}
        </AnimatedSection>
      </div>
    </section>
  );
}

export default PageHero;

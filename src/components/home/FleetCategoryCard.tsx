import Image from "next/image";
import Link from "next/link";
import type { FleetCategory } from "@/data/site";
import { iconMap, imageAlt } from "@/lib/utils";
import { AnimatedSection } from "@/components/common/AnimatedSection";

export interface FleetCategoryCardProps {
  category: FleetCategory;
  index?: number;
}

export function FleetCategoryCard({ category, index = 0 }: FleetCategoryCardProps) {
  const Icon = iconMap[category.icon];

  return (
    <AnimatedSection delay={(index % 3) * 0.08} className="h-full">
      <Link
        href={`/fleet#${category.id}`}
        className="group block h-full rounded-3xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-orange"
      >
        <article className="relative h-72 overflow-hidden rounded-3xl border border-white/10 bg-navy-900 shadow-card transition-all duration-300 hover:-translate-y-1.5 hover:border-orange/40 hover:shadow-lift">
          <Image
            src={category.image}
            alt={imageAlt(category.image)}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover opacity-75 transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-navy/10" aria-hidden="true" />

          <div className="absolute inset-x-0 bottom-0 p-6">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange text-white">
              <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <h3 className="mt-4 font-display text-lg font-bold leading-snug text-white">
              {category.name}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-white/70">{category.description}</p>
          </div>
        </article>
      </Link>
    </AnimatedSection>
  );
}

export default FleetCategoryCard;

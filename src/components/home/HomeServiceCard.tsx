import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { HomeService } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { iconMap, imageAlt } from "@/lib/utils";
import { AnimatedSection } from "@/components/common/AnimatedSection";

export interface HomeServiceCardProps {
  service: HomeService;
  index?: number;
  lang?: Lang;
}

export function HomeServiceCard({ service, index = 0, lang = "en" }: HomeServiceCardProps) {
  const Icon = iconMap[service.icon];

  return (
    <AnimatedSection delay={(index % 3) * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-navy/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-orange/30 hover:shadow-lift">
        <div className="relative h-44 overflow-hidden bg-navy sm:h-48">
          <Image
            src={service.image}
            alt={imageAlt(service.image)}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-navy/10" aria-hidden="true" />
        </div>

        <div className="relative flex flex-1 flex-col p-7 pt-10">
          <span className="absolute -top-7 left-6 flex h-14 w-14 items-center justify-center rounded-2xl border-4 border-white bg-navy text-gold transition-colors duration-300 group-hover:bg-orange group-hover:text-white">
            <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
          </span>

          <h3 className="font-display text-lg font-bold leading-snug tracking-tight text-navy sm:text-xl">
            {service.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
            {service.description}
          </p>

          <Link
            href={`/services#${service.id}`}
            className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-orange-700 transition-colors hover:text-orange-800"
          >
            {lang === "hi" ? `${service.title} देखें` : `View ${service.title}`}
            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </AnimatedSection>
  );
}

export default HomeServiceCard;

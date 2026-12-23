import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { FleetType } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { iconMap, imageAlt } from "@/lib/utils";
import { AnimatedSection } from "@/components/common/AnimatedSection";

const copy = {
  en: {
    vehicle: "Vehicle",
    useCases: "Typical use cases",
    enquiry: "Request Vehicle Enquiry",
  },
  hi: {
    vehicle: "वाहन",
    useCases: "आम उपयोग",
    enquiry: "वाहन के लिए पूछताछ करें",
  },
} as const;

export interface FleetTypeCardProps {
  vehicle: FleetType;
  index: number;
  lang?: Lang;
}

export function FleetTypeCard({ vehicle, index, lang = "en" }: FleetTypeCardProps) {
  const Icon = iconMap[vehicle.icon];
  const t = copy[lang];

  return (
    <AnimatedSection delay={(index % 2) * 0.08} className="h-full">
      <article
        id={vehicle.id}
        className="group h-full overflow-hidden rounded-4xl border border-navy/10 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:border-orange/30 hover:shadow-lift"
      >
        <div className="relative h-64 overflow-hidden bg-navy sm:h-72">
          <Image
            src={vehicle.image}
            alt={imageAlt(vehicle.image)}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent" aria-hidden="true" />
          <span className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/95 text-navy shadow-sm backdrop-blur">
            <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="absolute bottom-5 left-5 font-display text-xs font-extrabold uppercase tracking-[0.2em] text-white/80">
            {t.vehicle} 0{index + 1}
          </span>
        </div>

        <div className="p-7">
          <h3 className="font-display text-xl font-extrabold tracking-tight text-navy sm:text-2xl">
            {vehicle.name}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{vehicle.description}</p>

          <div className="mt-6 border-t border-navy/10 pt-5">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-700">
              {t.useCases}
            </p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {vehicle.useCases.map((useCase) => (
                <li
                  key={useCase}
                  className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-xs font-semibold text-navy/75"
                >
                  <Check size={13} className="text-orange" aria-hidden="true" />
                  {useCase}
                </li>
              ))}
            </ul>
          </div>

          <Link
            href="/contact"
            className="group/link mt-7 inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-bold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/40 hover:text-orange-700 hover:shadow-soft"
          >
            {t.enquiry}
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover/link:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </AnimatedSection>
  );
}

export default FleetTypeCard;

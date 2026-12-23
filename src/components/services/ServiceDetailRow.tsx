import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import type { DetailService } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { cn, iconMap, imageAlt } from "@/lib/utils";
import { AnimatedSection } from "@/components/common/AnimatedSection";

const copy = {
  en: { enquire: "Enquire About This Service" },
  hi: { enquire: "इस सेवा के बारे में पूछताछ करें" },
} as const;

export interface ServiceDetailRowProps {
  service: DetailService;
  index: number;
  lang?: Lang;
}

export function ServiceDetailRow({ service, index, lang = "en" }: ServiceDetailRowProps) {
  const Icon = iconMap[service.icon];
  const reverse = index % 2 === 1;
  const t = copy[lang];

  return (
    <AnimatedSection>
      <article
        id={service.id}
        className="grid gap-7 rounded-4xl border border-navy/10 bg-white p-4 shadow-soft transition-shadow duration-300 hover:shadow-card lg:grid-cols-2 lg:items-center lg:gap-12 lg:p-6"
      >
        <div
          className={cn(
            "relative h-64 overflow-hidden rounded-3xl bg-navy sm:h-80",
            reverse && "lg:order-2",
          )}
        >
          <Image
            src={service.image}
            alt={imageAlt(service.image)}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
          <span className="absolute inset-0 bg-navy/10" aria-hidden="true" />
          <span className="absolute left-5 top-5 rounded-xl bg-white px-3.5 py-2 font-display text-xs font-extrabold text-navy shadow-sm">
            0{index + 1}
          </span>
        </div>

        <div className="px-3 pb-3 lg:px-6 lg:py-5">
          <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/10 text-orange">
            <Icon size={23} strokeWidth={1.8} aria-hidden="true" />
          </span>
          <h3 className="mt-5 font-display text-2xl font-extrabold tracking-tight text-navy sm:text-3xl">
            {service.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-slate-600">{service.description}</p>

          <ul className="mt-6 space-y-2.5 border-t border-navy/10 pt-5">
            {service.benefits.map((benefit) => (
              <li key={benefit} className="flex items-start gap-2.5 text-sm text-slate-700">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-orange/10 text-orange">
                  <Check size={13} strokeWidth={2.5} aria-hidden="true" />
                </span>
                {benefit}
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="group mt-7 inline-flex items-center gap-2 rounded-full border border-navy/15 bg-white px-5 py-2.5 text-sm font-bold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/40 hover:text-orange-700 hover:shadow-soft"
          >
            {t.enquire}
            <ArrowRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </article>
    </AnimatedSection>
  );
}

export default ServiceDetailRow;

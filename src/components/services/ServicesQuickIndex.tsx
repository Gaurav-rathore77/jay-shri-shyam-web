import Link from "next/link";
import { ArrowDownRight } from "lucide-react";
import { getSiteContent } from "@/data/localized";
import type { Lang } from "@/lib/i18n";

const copy = {
  en: {
    eyebrow: "Service Index",
    title: "Jump to a service",
    description: "Nine ways we help businesses move goods across India.",
  },
  hi: {
    eyebrow: "सेवा सूची",
    title: "सीधे सेवा पर जाएं",
    description: "पूरे भारत में व्यवसायों को सामान भेजने में मदद करने के नौ तरीके।",
  },
} as const;

export interface ServicesQuickIndexProps {
  lang: Lang;
}

export function ServicesQuickIndex({ lang }: ServicesQuickIndexProps) {
  const t = copy[lang];
  const { detailServices } = getSiteContent(lang);

  return (
    <section className="border-b border-navy/5 bg-white py-10 sm:py-12">
      <div className="container mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">{t.eyebrow}</p>
            <h2 className="mt-2 font-display text-xl font-extrabold text-navy sm:text-2xl">
              {t.title}
            </h2>
          </div>
          <p className="text-sm text-slate-600">{t.description}</p>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {detailServices.map((service, index) => (
            <Link
              key={service.id}
              href={`#${service.id}`}
              className="group flex items-center gap-3 rounded-2xl border border-navy/10 bg-white px-4 py-3.5 text-sm font-semibold text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/30 hover:text-orange-700 hover:shadow-soft"
            >
              <span className="font-display text-xs font-extrabold text-orange-700">
                0{index + 1}
              </span>
              <span className="flex-1">{service.title}</span>
              <ArrowDownRight
                size={17}
                className="text-slate-400 transition-transform duration-300 group-hover:translate-y-1 group-hover:text-orange-700"
                aria-hidden="true"
              />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesQuickIndex;

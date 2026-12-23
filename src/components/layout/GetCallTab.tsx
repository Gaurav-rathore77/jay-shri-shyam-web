import { PhoneCall } from "lucide-react";
import { siteConfig } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { formatPhone, telLink } from "@/lib/utils";

const copy = {
  en: {
    label: "Get a Call",
    title: `Call ${siteConfig.primaryContact.name} · +91 ${formatPhone(siteConfig.primaryContact.phone)}`,
    aria: `Get a call — call ${siteConfig.primaryContact.name} at +91 ${formatPhone(siteConfig.primaryContact.phone)}`,
  },
  hi: {
    label: "कॉल करें",
    title: `${siteConfig.primaryContact.name} को कॉल करें · +91 ${formatPhone(siteConfig.primaryContact.phone)}`,
    aria: `कॉल करें — ${siteConfig.primaryContact.name} को +91 ${formatPhone(siteConfig.primaryContact.phone)} पर कॉल करें`,
  },
} as const;

export interface GetCallTabProps {
  lang: Lang;
}

/**
 * Fixed click-to-call tab on the left edge, matching the requested "GET A CALL"
 * side action. It calls the primary contact (Vijay Kumar) directly.
 */
export function GetCallTab({ lang }: GetCallTabProps) {
  const text = copy[lang];

  return (
    <a
      href={telLink(siteConfig.primaryContact.phone)}
      aria-label={text.aria}
      title={text.title}
      className="group fixed left-0 top-1/2 z-30 flex -translate-y-1/2 flex-col items-center gap-1 rounded-r-2xl border border-l-0 border-navy/15 bg-gold px-1.5 py-3 text-navy shadow-[0_14px_34px_-12px_rgba(11,35,66,0.55)] transition-all duration-300 hover:bg-orange hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy sm:gap-2 sm:rounded-r-3xl sm:px-2.5 sm:py-4 print:hidden"
    >
      <PhoneCall
        size={14}
        strokeWidth={2.2}
        className="shrink-0 transition-transform duration-300 group-hover:-rotate-12 sm:h-[17px] sm:w-[17px]"
        aria-hidden="true"
      />
      <span className="rotate-180 whitespace-nowrap text-[10px] font-extrabold uppercase leading-none tracking-[0.18em] [writing-mode:vertical-rl] sm:text-[11px] sm:tracking-[0.2em]">
        {text.label}
      </span>
      <span
        className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-orange transition-colors duration-300 group-hover:bg-gold"
        aria-hidden="true"
      />
    </a>
  );
}

export default GetCallTab;

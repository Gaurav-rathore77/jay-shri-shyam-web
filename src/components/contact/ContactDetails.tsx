import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { getSiteText } from "@/data/localized";
import { siteConfig } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { formatPhone, telLink, whatsappLink } from "@/lib/utils";

const copy = {
  en: {
    getInTouch: "Get In Touch",
    callTeam: "Call our team",
    primaryLabel: "Primary contact",
    callNow: "Call now",
    whatsappMessage: "Hello! I'd like to discuss a transport requirement.",
    chatWhatsapp: `Chat with ${siteConfig.primaryContact.name} on WhatsApp`,
    ourAddress: "Our Address",
    mapCta: "View on Google Maps",
    note: "Call or message us to confirm pickup availability and discuss the next steps.",
  },
  hi: {
    getInTouch: "संपर्क करें",
    callTeam: "हमारी टीम को कॉल करें",
    primaryLabel: "प्राथमिक संपर्क",
    callNow: "अभी कॉल करें",
    whatsappMessage: "नमस्ते! मुझे एक ट्रांसपोर्ट आवश्यकता पर चर्चा करनी है।",
    chatWhatsapp: `WhatsApp पर ${siteConfig.primaryContact.name} से चैट करें`,
    ourAddress: "हमारा पता",
    mapCta: "Google Maps पर देखें",
    note: "पिकअप उपलब्धता की पुष्टि करने और अगले कदमों पर चर्चा करने के लिए हमें कॉल या संदेश करें।",
  },
} as const;

export interface ContactDetailsProps {
  lang?: Lang;
}

export function ContactDetails({ lang = "en" }: ContactDetailsProps) {
  const t = copy[lang];
  const siteText = getSiteText(lang);

  return (
    <div className="space-y-6">
      <div className="rounded-4xl border border-navy/10 bg-white p-7 shadow-card sm:p-9">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-orange-700">
          {t.getInTouch}
        </p>
        <h2 className="mt-3 font-display text-2xl font-extrabold tracking-tight text-navy">
          {siteConfig.name}
        </h2>
        <p className="mt-2 text-sm text-slate-600">{siteText.location}</p>

        <div className="mt-7">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            {t.callTeam}
          </p>
          <div className="mt-3 space-y-2.5">
            {siteConfig.phones.map((phone) => {
              const isPrimary = phone === siteConfig.primaryContact.phone;
              return (
                <a
                  key={phone}
                  href={telLink(phone)}
                  className="group flex items-center gap-3 rounded-2xl border border-navy/10 bg-mist px-4 py-3.5 text-navy transition-all duration-300 hover:-translate-y-0.5 hover:border-orange/40 hover:bg-white hover:text-orange-700 hover:shadow-soft"
                >
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-navy text-white transition-colors group-hover:bg-orange">
                    <Phone size={16} aria-hidden="true" />
                  </span>
                  <span className="flex-1">
                    <span className="block whitespace-nowrap font-display text-sm font-bold sm:text-base">
                      +91 {formatPhone(phone)}
                    </span>
                    {isPrimary ? (
                      <span className="mt-0.5 block text-xs font-semibold text-orange-700">
                        {siteConfig.primaryContact.name} · {t.primaryLabel}
                      </span>
                    ) : null}
                  </span>
                  <span className="hidden text-xs font-semibold text-slate-600 group-hover:text-orange-700 sm:inline">
                    {t.callNow}
                  </span>
                </a>
              );
            })}
          </div>
        </div>

        <a
          href={whatsappLink(t.whatsappMessage)}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 flex items-center gap-3 rounded-2xl bg-[#25D366] px-5 py-4 font-bold text-navy shadow-[0_12px_30px_-12px_rgba(37,211,102,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
        >
          <MessageCircle size={19} fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
          <span className="flex-1">{t.chatWhatsapp}</span>
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden="true"
          />
        </a>
      </div>

      <div className="rounded-4xl bg-navy-gradient p-7 text-white shadow-card sm:p-9">
        <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/10 text-gold">
          <MapPin size={21} aria-hidden="true" />
        </span>
        <h2 className="mt-5 font-display text-xl font-bold">{t.ourAddress}</h2>
        <p className="mt-3 text-sm leading-relaxed text-white/75">{siteText.location}</p>

        <a
          href={siteConfig.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-bold text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-700 hover:bg-orange-700"
        >
          {t.mapCta}
          <ArrowUpRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            aria-hidden="true"
          />
        </a>

        <p className="mt-7 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/70">
          {t.note}
        </p>
      </div>
    </div>
  );
}

export default ContactDetails;

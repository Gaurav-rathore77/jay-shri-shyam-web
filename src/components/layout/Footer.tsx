import { ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { getSiteContent, getSiteText } from "@/data/localized";
import { siteConfig } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { cn, formatPhone, telLink, whatsappLink } from "@/lib/utils";

const copy = {
  en: {
    logoAlt: "JAY SHRI SHYAM TRANSPORT emblem",
    subtitle: "Transport • Mundka",
    tagline: "Built on reliability, safety and on-time delivery.",
    coverageSuffix: "Service",
    quickLinks: "Quick Links",
    ourServices: "Our Services",
    contactUs: "Contact Us",
    whatsappMessage: "Hello! I'd like to know more about your transport services.",
    chatWhatsapp: "Chat on WhatsApp",
    rights: "All rights reserved.",
    footerLine: "Moving with trust across India —",
    locationShort: "Mundka, Delhi",
  },
  hi: {
    logoAlt: "JAY SHRI SHYAM TRANSPORT लोगो",
    subtitle: "ट्रांसपोर्ट • मुंडका",
    tagline: "भरोसे, सुरक्षा और समय पर डिलीवरी पर आधारित।",
    coverageSuffix: "सेवा",
    quickLinks: "त्वरित लिंक",
    ourServices: "हमारी सेवाएं",
    contactUs: "संपर्क करें",
    whatsappMessage: "नमस्ते! मुझे आपकी ट्रांसपोर्ट सेवाओं के बारे में अधिक जानकारी चाहिए।",
    chatWhatsapp: "WhatsApp पर चैट करें",
    rights: "सर्वाधिकार सुरक्षित।",
    footerLine: "भरोसे के साथ पूरे भारत में —",
    locationShort: "मुंडका, दिल्ली",
  },
} as const;

export interface FooterProps {
  lang: Lang;
  className?: string;
}

export function Footer({ lang, className }: FooterProps) {
  const t = copy[lang];
  const { navigation, detailServices } = getSiteContent(lang);
  const siteText = getSiteText(lang);
  const linkClass =
    "group inline-flex items-center gap-1.5 text-sm text-white/65 transition-colors hover:text-gold";

  return (
    <footer className={cn("bg-navy-950 text-white", className)}>
      <div className="h-1 w-full bg-logo-gradient" aria-hidden="true" />
      <div className="container mx-auto px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="lg:pr-6">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="relative h-14 w-14 overflow-hidden rounded-2xl shadow-lg shadow-black/20 ring-1 ring-gold/50">
                <Image
                  src="/images/logo.jpg"
                  alt={t.logoAlt}
                  width={56}
                  height={56}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="flex flex-col leading-none">
                <span className="font-display text-base font-extrabold tracking-tight">JAY SHRI SHYAM</span>
                <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.22em] text-gold">
                  {t.subtitle}
                </span>
              </span>
            </Link>
            <p className="mt-6 text-sm leading-relaxed text-white/60">
              {siteText.description} {t.tagline}
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold text-white/75">
              <MapPin size={14} className="text-gold" aria-hidden="true" />
              {siteText.coverage} {t.coverageSuffix}
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              {t.quickLinks}
            </h3>
            <ul className="mt-6 space-y-3">
              {navigation.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                    <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              {t.ourServices}
            </h3>
            <ul className="mt-6 space-y-3">
              {detailServices.slice(0, 6).map((service) => (
                <li key={service.id}>
                  <Link href={`/services#${service.id}`} className={linkClass}>
                    {service.title}
                    <ArrowUpRight size={14} className="opacity-0 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold uppercase tracking-[0.18em] text-white">
              {t.contactUs}
            </h3>
            <ul className="mt-6 space-y-4 text-sm text-white/65">
              <li>
                <a
                  href={siteConfig.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <MapPin size={17} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                  {siteText.location}
                </a>
              </li>
              {siteConfig.phones.map((phone) => (
                <li key={phone}>
                  <a href={telLink(phone)} className={linkClass}>
                    <Phone size={16} className="shrink-0 text-gold" aria-hidden="true" />
                    <span>
                      +91 {formatPhone(phone)}
                      {phone === siteConfig.primaryContact.phone ? (
                        <span className="text-white/45"> · {siteConfig.primaryContact.name}</span>
                      ) : null}
                    </span>
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={whatsappLink(t.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  <MessageCircle size={16} className="shrink-0 text-gold" aria-hidden="true" />
                  {t.chatWhatsapp}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col items-center justify-between gap-3 px-5 py-6 text-center text-xs text-white/60 sm:flex-row sm:px-8 sm:text-left lg:px-12">
          <p>© {new Date().getFullYear()} {siteConfig.name}. {t.rights}</p>
          <p>
            {t.footerLine} <span className="text-gold">{t.locationShort}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;

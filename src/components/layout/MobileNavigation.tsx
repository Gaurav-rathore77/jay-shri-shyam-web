"use client";

import { AnimatePresence, LazyMotion, domAnimation, m } from "framer-motion";
import { ArrowUpRight, MapPin, Phone, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { siteConfig, type NavLink } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { cn, formatPhone, telLink } from "@/lib/utils";
import { PrimaryButton } from "@/components/common/PrimaryButton";

const copy = {
  en: {
    logoAlt: "JAY SHRI SHYAM TRANSPORT emblem",
    subtitle: "Transport • Mundka",
    backdropAria: "Close navigation menu",
    dialogAria: "Navigation menu",
    navAria: "Mobile navigation",
    closeAria: "Close menu",
    reachUs: "Reach Us",
    quote: "Get a Free Quote",
  },
  hi: {
    logoAlt: "JAY SHRI SHYAM TRANSPORT लोगो",
    subtitle: "ट्रांसपोर्ट • मुंडका",
    backdropAria: "नेविगेशन मेनू बंद करें",
    dialogAria: "नेविगेशन मेनू",
    navAria: "मोबाइल नेविगेशन",
    closeAria: "मेनू बंद करें",
    reachUs: "संपर्क करें",
    quote: "मुफ़्त कोटेशन पाएं",
  },
} as const;

export interface MobileNavigationProps {
  open: boolean;
  onClose: () => void;
  lang: Lang;
  navigation: NavLink[];
}

export function MobileNavigation({ open, onClose, lang, navigation }: MobileNavigationProps) {
  const pathname = usePathname();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const t = copy[lang];

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => closeButtonRef.current?.focus(), 50);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab" || !panelRef.current) return;

      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
      ).filter((element) => element.offsetParent !== null);

      if (focusable.length === 0) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  return (
    <LazyMotion features={domAnimation} strict>
      <AnimatePresence>
        {open ? (
        <>
          <m.button
            type="button"
            aria-label={t.backdropAria}
            className="fixed inset-0 z-40 bg-navy/70 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
          />

          <m.div
            ref={panelRef}
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label={t.dialogAria}
            className="fixed right-0 top-0 z-50 flex h-full w-[88%] max-w-sm flex-col bg-navy shadow-2xl lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "tween", duration: 0.35, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-6 py-4">
              <span className="flex min-w-0 items-center gap-2.5">
                <span className="relative h-9 w-9 shrink-0 overflow-hidden rounded-xl ring-1 ring-gold/50">
                  <Image
                    src="/images/logo.jpg"
                    alt={t.logoAlt}
                    width={36}
                    height={36}
                    className="h-full w-full object-cover"
                  />
                </span>
                <span className="flex min-w-0 flex-col leading-tight">
                  <span className="truncate font-display text-sm font-extrabold tracking-tight text-white">
                    JAY SHRI SHYAM
                  </span>
                  <span className="mt-0.5 text-[9px] font-bold uppercase tracking-[0.18em] text-gold">
                    {t.subtitle}
                  </span>
                </span>
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label={t.closeAria}
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:bg-white/10"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <nav
              className="flex-1 overflow-y-auto px-6 py-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              aria-label={t.navAria}
            >
              <ul className="space-y-0.5">
                {navigation.map((link, index) => {
                  const active = pathname === link.href;
                  return (
                    <m.li
                      key={link.href}
                      initial={{ opacity: 0, x: 24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.08 + index * 0.045, duration: 0.35 }}
                    >
                      <Link
                        href={link.href}
                        onClick={onClose}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "group flex items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold transition-colors",
                          active ? "bg-orange text-white" : "text-white/75 hover:bg-white/10 hover:text-white",
                        )}
                      >
                        {link.label}
                        <ArrowUpRight size={17} className="opacity-50 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" aria-hidden="true" />
                      </Link>
                    </m.li>
                  );
                })}
              </ul>

              <div className="mt-6 border-t border-white/10 pt-5">
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-gold">
                  {t.reachUs}
                </p>
                <div className="space-y-3 text-sm text-white/70">
                  <p className="flex items-start gap-3">
                    <MapPin size={17} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                    {siteConfig.location}
                  </p>
                  {siteConfig.phones.map((phone) => (
                    <a key={phone} href={telLink(phone)} className="flex items-center gap-3 transition-colors hover:text-white">
                      <Phone size={16} className="shrink-0 text-gold" aria-hidden="true" />
                      <span>
                        +91 {formatPhone(phone)}
                        {phone === siteConfig.primaryContact.phone ? (
                          <span className="text-white/50"> · {siteConfig.primaryContact.name}</span>
                        ) : null}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </nav>

            <div className="border-t border-white/10 p-5">
              <PrimaryButton href="/contact" onClick={onClose} fullWidth icon={<ArrowUpRight size={18} aria-hidden="true" />}>
                {t.quote}
              </PrimaryButton>
            </div>
          </m.div>
        </>
        ) : null}
      </AnimatePresence>
    </LazyMotion>
  );
}

export default MobileNavigation;

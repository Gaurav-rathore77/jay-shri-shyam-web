"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import type { NavLink } from "@/data/site";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { LanguageToggle } from "./LanguageToggle";

const MobileNavigation = dynamic(() => import("./MobileNavigation"));

const copy = {
  en: {
    subtitle: "Transport • Mundka",
    navAria: "Main navigation",
    quote: "Get a Quote",
    menuAria: "Open navigation menu",
    logoAlt: "JAY SHRI SHYAM TRANSPORT emblem",
  },
  hi: {
    subtitle: "ट्रांसपोर्ट • मुंडका",
    navAria: "मुख्य नेविगेशन",
    quote: "कोटेशन लें",
    menuAria: "नेविगेशन मेनू खोलें",
    logoAlt: "JAY SHRI SHYAM TRANSPORT लोगो",
  },
} as const;

export interface NavbarProps {
  lang: Lang;
  navigation: NavLink[];
}

export function Navbar({ lang, navigation }: NavbarProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [navLoaded, setNavLoaded] = useState(false);
  const openMenu = useCallback(() => {
    setNavLoaded(true);
    setMenuOpen(true);
  }, []);
  const preloadMenu = useCallback(() => setNavLoaded(true), []);
  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const t = copy[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "sticky top-0 z-40 w-full border-b border-gold/20 bg-navy text-white transition-shadow duration-300",
          scrolled && "shadow-[0_10px_35px_-15px_rgba(0,0,0,0.6)]",
        )}
      >
        <div className="container mx-auto flex h-[72px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:gap-6 sm:px-8 lg:px-12">
          <Link href="/" className="group flex min-w-0 shrink-0 items-center gap-2.5 sm:gap-3">
            <span className="relative h-10 w-10 shrink-0 overflow-hidden rounded-2xl shadow-lg shadow-black/20 ring-1 ring-gold/60 transition-transform duration-300 group-hover:-rotate-3 sm:h-11 sm:w-11">
              <Image
                src="/images/logo.jpg"
                alt={t.logoAlt}
                width={44}
                height={44}
                priority
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-[14px] font-extrabold tracking-tight sm:text-base">
                JAY SHRI SHYAM
              </span>
              <span className="mt-1 text-[9px] font-bold uppercase tracking-[0.18em] text-gold sm:text-[11px] sm:tracking-[0.24em]">
                {t.subtitle}
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label={t.navAria}>
            {navigation.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative whitespace-nowrap rounded-full px-3 py-2.5 text-[13px] font-semibold transition-colors duration-200 xl:px-4",
                    active ? "text-gold" : "text-white/75 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {link.label}
                  {active ? (
                    <span className="absolute inset-x-4 -bottom-[3px] h-[2px] rounded-full bg-gold" aria-hidden="true" />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <LanguageToggle lang={lang} />

            <Link
              href="/contact"
              className="hidden items-center gap-2 whitespace-nowrap rounded-full bg-orange px-5 py-2.5 text-[13px] font-bold text-white shadow-orange transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 xl:inline-flex"
            >
              {t.quote}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openMenu}
              onPointerEnter={preloadMenu}
              onFocus={preloadMenu}
              aria-label={t.menuAria}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 sm:h-11 sm:w-11 lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {navLoaded ? (
        <MobileNavigation
          open={menuOpen}
          onClose={closeMenu}
          lang={lang}
          navigation={navigation}
        />
      ) : null}
    </>
  );
}

export default Navbar;

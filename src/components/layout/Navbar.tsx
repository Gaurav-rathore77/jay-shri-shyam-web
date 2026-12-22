"use client";

import { ArrowUpRight, Menu } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { navigation } from "@/data/site";
import { cn } from "@/lib/utils";

const MobileNavigation = dynamic(() => import("./MobileNavigation"));

export function Navbar() {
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
        <div className="container mx-auto flex h-[76px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link href="/" className="group flex shrink-0 items-center gap-3">
            <span className="relative h-11 w-11 overflow-hidden rounded-2xl ring-1 ring-gold/60 shadow-lg shadow-black/20 transition-transform duration-300 group-hover:-rotate-3">
              <Image
                src="/images/logo.jpg"
                alt="JAY SHRI SHYAM TRANSPORT emblem"
                width={44}
                height={44}
                priority
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-extrabold tracking-tight sm:text-base">
                JAY SHRI SHYAM
              </span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.24em] text-gold sm:text-[11px]">
                Transport • Mundka
              </span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {navigation.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative rounded-full px-3.5 py-2.5 text-[13px] font-semibold transition-colors duration-200 xl:px-4",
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

          <div className="flex items-center gap-3">
            <Link
              href="/contact"
              className="hidden items-center gap-2 rounded-full bg-orange px-5 py-2.5 text-[13px] font-bold text-white shadow-orange transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 xl:inline-flex"
            >
              Get a Quote
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={openMenu}
              onPointerEnter={preloadMenu}
              onFocus={preloadMenu}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 text-white transition-colors hover:bg-white/10 lg:hidden"
            >
              <Menu size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {navLoaded ? <MobileNavigation open={menuOpen} onClose={closeMenu} /> : null}
    </>
  );
}

export default Navbar;

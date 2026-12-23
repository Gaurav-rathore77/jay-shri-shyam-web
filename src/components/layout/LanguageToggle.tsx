"use client";

import { Languages, Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTransition } from "react";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export interface LanguageToggleProps {
  lang: Lang;
  className?: string;
}

/**
 * Switches the site between English and Hindi. The choice is kept in a cookie so
 * server components can render the selected language on every page.
 */
export function LanguageToggle({ lang, className }: LanguageToggleProps) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const nextLang: Lang = lang === "en" ? "hi" : "en";
  const label = lang === "en" ? "Hindi" : "English";
  const aria =
    lang === "en" ? "Switch language to Hindi" : "भाषा अंग्रेज़ी में बदलें";

  function toggleLanguage() {
    document.cookie = `lang=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;
    startTransition(() => {
      router.refresh();
    });
  }

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      disabled={pending}
      aria-label={aria}
      aria-busy={pending}
      title={aria}
      className={cn(
        "inline-flex h-10 shrink-0 items-center justify-center gap-1.5 rounded-full border border-white/70 bg-white/95 px-2.5 text-xs font-bold text-navy shadow-[0_8px_24px_-10px_rgba(0,0,0,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-cream focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold disabled:pointer-events-none disabled:opacity-80 sm:h-11 sm:gap-2 sm:px-3.5",
        className,
      )}
    >
      {pending ? (
        <Loader2 size={16} className="shrink-0 animate-spin text-orange" aria-hidden="true" />
      ) : (
        <Languages size={16} className="shrink-0 text-orange" aria-hidden="true" />
      )}
      <span className="hidden min-[380px]:inline">{label}</span>
    </button>
  );
}

export default LanguageToggle;

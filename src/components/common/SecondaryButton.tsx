"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface SecondaryButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  light?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

export function SecondaryButton({
  children,
  href,
  onClick,
  type = "button",
  className,
  icon,
  iconPosition = "right",
  fullWidth = false,
  light = false,
  external = false,
  ariaLabel,
}: SecondaryButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full border px-7 py-3.5 text-sm font-bold tracking-wide transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 active:translate-y-0",
    light
      ? "border-white/30 bg-white/5 text-white hover:border-white/60 hover:bg-white/10 focus-visible:outline-white"
      : "border-navy/15 bg-white text-navy hover:border-navy/40 hover:bg-mist focus-visible:outline-navy",
    fullWidth && "w-full",
    className,
  );

  const content = (
    <>
      {icon && iconPosition === "left" ? (
        <span className="transition-transform duration-300 group-hover:-translate-x-1">{icon}</span>
      ) : null}
      <span>{children}</span>
      {icon && iconPosition === "right" ? (
        <span className="transition-transform duration-300 group-hover:translate-x-1">{icon}</span>
      ) : null}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
          className={classes}
          aria-label={ariaLabel}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} aria-label={ariaLabel}>
      {content}
    </button>
  );
}

export default SecondaryButton;

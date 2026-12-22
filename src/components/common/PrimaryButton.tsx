"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface PrimaryButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
  external?: boolean;
  ariaLabel?: string;
}

export function PrimaryButton({
  children,
  href,
  onClick,
  type = "button",
  className,
  icon,
  iconPosition = "right",
  fullWidth = false,
  external = false,
  ariaLabel,
}: PrimaryButtonProps) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-2.5 rounded-full bg-orange px-7 py-3.5 text-sm font-bold tracking-wide text-white shadow-orange transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lift focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange active:translate-y-0",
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

export default PrimaryButton;

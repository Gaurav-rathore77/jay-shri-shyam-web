import { MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/data/site";
import { cn, formatPhone, telLink } from "@/lib/utils";

export interface ContactInformationProps {
  variant?: "light" | "dark";
  className?: string;
}

export function ContactInformation({
  variant = "light",
  className,
}: ContactInformationProps) {
  const dark = variant === "dark";

  const itemClass = cn(
    "flex items-start gap-3.5",
    dark ? "text-white/75" : "text-slate-600",
  );
  const iconClass = cn(
    "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl",
    dark ? "bg-white/10 text-orange" : "bg-orange/10 text-orange",
  );
  const linkClass = cn(
    "block transition-colors",
    dark ? "text-white hover:text-orange" : "text-navy hover:text-orange-700",
  );

  return (
    <div className={cn("space-y-5", className)}>
      <div className={itemClass}>
        <span className={iconClass} aria-hidden="true">
          <MapPin size={18} />
        </span>
        <div>
          <p className={cn("text-sm font-bold", dark ? "text-white" : "text-navy")}>
            Head Office
          </p>
          <p className="mt-1 text-sm leading-relaxed">{siteConfig.location}</p>
        </div>
      </div>

      <div className={itemClass}>
        <span className={iconClass} aria-hidden="true">
          <Phone size={18} />
        </span>
        <div>
          <p className={cn("text-sm font-bold", dark ? "text-white" : "text-navy")}>
            Call Us
          </p>
          <div className="mt-1 space-y-1">
            {siteConfig.phones.map((phone) => (
              <a key={phone} href={telLink(phone)} className={linkClass}>
                +91 {formatPhone(phone)}
              </a>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

export default ContactInformation;

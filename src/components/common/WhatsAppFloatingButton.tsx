import { MessageCircle } from "lucide-react";
import { cn, whatsappLink } from "@/lib/utils";

export interface WhatsAppFloatingButtonProps {
  message?: string;
  className?: string;
}

export function WhatsAppFloatingButton({
  message = "Hello! I'd like to know more about your transport services.",
  className,
}: WhatsAppFloatingButtonProps) {
  return (
    <div className={cn("fixed bottom-3 right-2 z-30 sm:bottom-7 sm:right-7", className)}>
      <a
        href={whatsappLink(message)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="group relative flex h-11 w-11 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_32px_-8px_rgba(37,211,102,0.65)] transition-transform duration-300 hover:-translate-y-1 hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#25D366] sm:h-14 sm:w-14"
      >
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-[#25D366]/50" aria-hidden="true" />
        <MessageCircle size={20} className="relative sm:hidden" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />
        <MessageCircle size={26} className="relative hidden sm:block" fill="currentColor" strokeWidth={1.5} aria-hidden="true" />

        <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-lg bg-navy px-3.5 py-2 text-sm font-semibold text-white opacity-0 shadow-lg transition-opacity duration-300 group-hover:opacity-100 sm:block">
          Chat with us
        </span>
      </a>
    </div>
  );
}

export default WhatsAppFloatingButton;

"use client";

import { usePathname } from "next/navigation";
import { socialBrand, WhatsAppIcon } from "./Icons";
import { siteConfig } from "@/lib/seo";

type WhatsAppQuoteButtonProps = {
  className?: string;
  label?: string;
};

export function WhatsAppQuoteButton({
  className = "",
  label = "Get a Quote on WhatsApp",
}: WhatsAppQuoteButtonProps) {
  return (
    <a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 bg-[#25D366] px-7 py-4 font-sans text-xs font-medium uppercase tracking-[0.18em] text-white shadow-sm shadow-black/20 transition-all hover:brightness-110 hover:shadow-md hover:shadow-black/25 ${className}`}
    >
      <WhatsAppIcon className="h-4 w-4" />
      {label}
    </a>
  );
}

/** Fixed corner button on public pages (hidden on admin). */
export function WhatsAppFloat() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={siteConfig.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Get a Quote on WhatsApp"
      className={`fixed bottom-5 right-4 z-50 flex items-center gap-2.5 rounded-full px-4 py-3.5 sm:bottom-6 sm:right-6 sm:px-5 ${socialBrand.whatsapp.className} ${socialBrand.whatsapp.hoverClassName}`}
    >
      <WhatsAppIcon className="h-5 w-5 sm:h-6 sm:w-6" />
      <span className="hidden font-sans text-[11px] font-medium uppercase tracking-[0.16em] sm:inline">
        Get a Quote
      </span>
    </a>
  );
}

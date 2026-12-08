"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";
import { siteConfig } from "@/lib/seo";

type HeaderProps = {
  variant?: "overlay" | "solid";
};

const homeLinks = [
  { href: "/#catalogue", label: "Products" },
  { href: "/catalogue", label: "Catalogue" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export default function Header({ variant = "overlay" }: HeaderProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const isSolid = variant === "solid" || pathname !== "/";

  return (
    <header
      className={`inset-x-0 top-0 z-40 px-4 py-4 sm:px-8 sm:py-5 lg:px-12 ${
        isSolid
          ? "sticky border-b border-hairline bg-cream/95 backdrop-blur-sm"
          : "absolute"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80 sm:gap-3"
        >
          <Image
            src="/spe.png"
            alt="S.P. Enterprises logo"
            width={64}
            height={64}
            className="h-9 w-9 rounded-sm sm:h-10 sm:w-10"
            priority
          />
          <span className="font-display text-lg font-normal tracking-wide text-brown sm:text-xl md:text-2xl">
            S.P. Enterprises
          </span>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex xl:gap-10">
          {homeLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-brown transition-opacity hover:opacity-60"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={siteConfig.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#25D366] px-5 py-2.5 font-sans text-xs font-medium uppercase tracking-[0.18em] text-white shadow-sm shadow-black/15 transition-all hover:brightness-110"
          >
            <WhatsAppIcon className="h-3.5 w-3.5" />
            Get a Quote
          </a>
        </nav>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex h-10 w-10 shrink-0 items-center justify-center text-brown lg:hidden"
        >
          {open ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <MenuIcon className="h-5 w-5" />
          )}
        </button>
      </div>

      {open && (
        <div className="mt-3 border border-hairline bg-cream/95 p-5 backdrop-blur-sm lg:hidden">
          <nav className="flex flex-col gap-4">
            {homeLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setOpen(false)}
                className="font-sans text-xs font-medium uppercase tracking-[0.22em] text-brown"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="mt-1 inline-flex items-center justify-center gap-2 bg-[#25D366] px-5 py-3 text-center font-sans text-xs font-medium uppercase tracking-[0.18em] text-white"
            >
              <WhatsAppIcon className="h-3.5 w-3.5" />
              Get a Quote on WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

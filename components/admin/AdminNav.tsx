"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { logoutAction } from "@/app/actions/admin";
import {
  ExternalLinkIcon,
  GridIcon,
  InboxIcon,
  LayersIcon,
  LogoutIcon,
  PackageIcon,
} from "@/components/Icons";

const links = [
  { href: "/admin", label: "Dashboard", icon: GridIcon, exact: true },
  { href: "/admin/categories", label: "Categories", icon: LayersIcon, exact: false },
  { href: "/admin/products", label: "Products", icon: PackageIcon, exact: false },
  { href: "/admin/inquiries", label: "Inquiries", icon: InboxIcon, exact: false },
] as const;

export default function AdminNav() {
  const pathname = usePathname();

  return (
    <header className="border-b border-hairline bg-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-sans text-[10px] uppercase tracking-[0.22em] text-brown-muted">
            S.P. Enterprises CRM
          </p>
          <Link href="/admin" className="font-serif text-xl text-brown">
            Admin
          </Link>
        </div>
        <nav className="flex flex-wrap items-center gap-2 sm:gap-3">
          {links.map((link) => {
            const active = link.exact
              ? pathname === link.href
              : pathname.startsWith(link.href);
            const Icon = link.icon;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`inline-flex items-center gap-1.5 font-sans text-[11px] font-medium uppercase tracking-[0.16em] transition-opacity hover:opacity-60 ${
                  active ? "text-brown" : "text-brown-muted"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-brown-muted hover:opacity-70"
          >
            <ExternalLinkIcon className="h-3.5 w-3.5" />
            View site
          </Link>
          <form action={logoutAction}>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 border border-brown px-3 py-1.5 font-sans text-[11px] uppercase tracking-[0.16em] text-brown"
            >
              <LogoutIcon className="h-3.5 w-3.5" />
              Log out
            </button>
          </form>
        </nav>
      </div>
    </header>
  );
}

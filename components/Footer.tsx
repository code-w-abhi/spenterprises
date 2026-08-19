import { siteConfig } from "@/lib/seo";

const socialLinks = [
  { href: siteConfig.instagram, label: "Instagram" },
  { href: siteConfig.linkedin, label: "LinkedIn" },
  { href: siteConfig.facebook, label: "Facebook" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#3d2b1f] px-4 pb-8 pt-2 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
        <p className="font-sans text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/40 sm:text-[10px] sm:tracking-[0.18em]">
          © {year} S.P. Enterprises · All Rights Reserved
        </p>
        <nav aria-label="Social media" className="flex flex-wrap items-center gap-x-5 gap-y-2">
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/40 transition-opacity hover:opacity-70 sm:text-[10px] sm:tracking-[0.18em]"
            >
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

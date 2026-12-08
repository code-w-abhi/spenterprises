import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  socialBrand,
} from "./Icons";
import { siteConfig } from "@/lib/seo";

const socialLinks = [
  {
    href: siteConfig.instagram,
    icon: InstagramIcon,
    brand: socialBrand.instagram,
  },
  {
    href: siteConfig.linkedin,
    icon: LinkedInIcon,
    brand: socialBrand.linkedin,
  },
  {
    href: siteConfig.facebook,
    icon: FacebookIcon,
    brand: socialBrand.facebook,
  },
] as const;

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#3d2b1f] px-4 pb-8 pt-2 sm:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-5 border-t border-white/10 pt-6 sm:flex-row sm:items-center">
        <p className="font-sans text-[9px] uppercase leading-relaxed tracking-[0.14em] text-white/40 sm:text-[10px] sm:tracking-[0.18em]">
          © {year} S.P. Enterprises · All Rights Reserved
        </p>
        <nav
          aria-label="Social media"
          className="flex flex-wrap items-center gap-3"
        >
          {socialLinks.map(({ href, icon: Icon, brand }) => (
            <a
              key={brand.label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={brand.label}
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all ${brand.className} ${brand.hoverClassName}`}
            >
              <Icon className="h-[18px] w-[18px]" />
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}

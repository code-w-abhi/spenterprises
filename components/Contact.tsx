"use client";

import { useActionState } from "react";
import Reveal from "./Reveal";
import {
  contactBrand,
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
  LocationIcon,
  MailIcon,
  PhoneIcon,
  SendIcon,
  socialBrand,
  WhatsAppIcon,
} from "./Icons";
import { WhatsAppQuoteButton } from "./WhatsAppQuote";
import { submitInquiry, type ContactState } from "@/app/actions/contact";
import { siteConfig } from "@/lib/seo";

const CONTACT_EMAIL = "spenterprises575@gmail.com";
const CONTACT_PHONE = "+91-70095 21005";
const ADDRESS =
  "B-32/2, Banda Bahadur Nagar, Street No 8, Bahadurke Road, Ludhiana 141008";

const contactLinkClass =
  "inline-flex max-w-full items-center gap-3 transition-all";

const contactIconClass =
  "flex h-9 w-9 shrink-0 items-center justify-center rounded-full";

const fieldClass =
  "w-full border-b border-white/20 bg-transparent py-2.5 font-sans text-sm text-white outline-none transition-colors placeholder:text-white/35 focus:border-gold";

const labelClass =
  "font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-white/50";

const initialState: ContactState = { ok: false };

export default function Contact() {
  const [state, formAction, pending] = useActionState(
    submitInquiry,
    initialState,
  );

  return (
    <section
      id="contact"
      className="relative scroll-mt-8 overflow-hidden bg-[#3d2b1f] px-4 py-16 text-white sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <p
        aria-hidden="true"
        className="pointer-events-none absolute right-[-4%] top-1/2 hidden -translate-y-1/2 select-none font-serif text-[18rem] italic leading-none text-white/[0.04] lg:block xl:text-[22rem]"
      >
        SPE
      </p>

      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2 lg:gap-0">
        <div className="min-w-0 lg:pr-14 xl:pr-20">
          <Reveal>
            <p className="mb-3 font-sans text-[11px] font-medium uppercase tracking-[0.28em] text-white/45 sm:text-xs">
              Get in Touch
            </p>
          </Reveal>
          <Reveal
            delay={100}
            as="h2"
            className="mb-3 font-serif text-3xl font-medium italic tracking-tight text-white sm:text-5xl md:text-[3.25rem]"
          >
            Contact Us
          </Reveal>
          <Reveal
            delay={180}
            as="p"
            className="mb-8 max-w-md font-sans text-sm leading-relaxed text-white/45 sm:mb-10 sm:text-[15px]"
          >
            For inquiries regarding pricing and discounts — we respond within
            24 hours.
          </Reveal>

          <Reveal delay={260}>
            <form action={formAction} className="flex flex-col gap-6 sm:gap-7">
              <div className="grid gap-6 sm:grid-cols-2 sm:gap-7">
                <label className="flex min-w-0 flex-col gap-2">
                  <span className={labelClass}>Name</span>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className={fieldClass}
                  />
                </label>
                <label className="flex min-w-0 flex-col gap-2">
                  <span className={labelClass}>Email</span>
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="your@email.com"
                    className={fieldClass}
                  />
                </label>
              </div>

              <label className="flex min-w-0 flex-col gap-2">
                <span className={labelClass}>Phone</span>
                <input
                  type="tel"
                  name="phone"
                  placeholder="+91 ..."
                  className={fieldClass}
                />
              </label>

              <label className="flex min-w-0 flex-col gap-2">
                <span className={labelClass}>Product of Interest</span>
                <input
                  type="text"
                  name="product"
                  placeholder="e.g. Woven Labels, Foiling Tags..."
                  className={fieldClass}
                />
              </label>

              <label className="flex min-w-0 flex-col gap-2">
                <span className={labelClass}>Message</span>
                <textarea
                  name="message"
                  required
                  rows={3}
                  placeholder="Tell us about your requirements..."
                  className={`${fieldClass} resize-none`}
                />
              </label>

              <div className="mt-1 flex w-full flex-col gap-3 sm:mt-2 sm:w-auto sm:flex-row sm:items-center">
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex w-full items-center justify-center gap-2 bg-gold px-7 py-4 font-sans text-xs font-medium uppercase tracking-[0.22em] text-white transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                >
                  <SendIcon className="h-3.5 w-3.5" />
                  {pending ? "Sending..." : "Send Inquiry"}
                </button>
                <WhatsAppQuoteButton className="w-full sm:w-auto" />
              </div>

              {state.ok && (
                <p className="font-sans text-xs text-white/60">
                  Thank you — your inquiry was received. We usually respond
                  within 24 hours. You can also reach us at{" "}
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="underline underline-offset-2"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              )}

              {state.error && (
                <p className="font-sans text-xs text-red-200">{state.error}</p>
              )}
            </form>
          </Reveal>
        </div>

        <div className="relative flex min-w-0 flex-col justify-center border-t border-white/10 pt-10 lg:border-l lg:border-t-0 lg:pl-14 lg:pt-0 xl:pl-20">
          <Reveal delay={180} className="mb-8 sm:mb-10">
            {/* <p className="font-serif text-4xl tracking-wide text-white/90 sm:text-6xl">
              SPE
            </p> */}
            <p className="mt-1 font-serif text-lg italic text-white sm:text-2xl">
              S.P. Enterprises
            </p>
            <p className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-gold sm:text-[11px] sm:tracking-[0.28em]">
              Ludhiana, Punjab, India
            </p>
          </Reveal>

          <ul className="space-y-5 font-sans text-sm text-white/75 sm:text-[15px]">
            <Reveal as="li" delay={280}>
              <a
                href={`tel:${CONTACT_PHONE.replace(/[\s-]/g, "")}`}
                className={`${contactLinkClass} ${contactBrand.phone.hoverClassName}`}
              >
                <span
                  className={`${contactIconClass} ${contactBrand.phone.className}`}
                >
                  <PhoneIcon className="h-4 w-4" />
                </span>
                <span className="break-words">{CONTACT_PHONE}</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={310}>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactLinkClass} ${socialBrand.whatsapp.hoverClassName}`}
              >
                <span
                  className={`${contactIconClass} ${socialBrand.whatsapp.className}`}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                </span>
                <span className="break-words">Get a Quote on WhatsApp</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={340}>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className={`${contactLinkClass} ${contactBrand.mail.hoverClassName}`}
              >
                <span
                  className={`${contactIconClass} ${contactBrand.mail.className}`}
                >
                  <MailIcon className="h-4 w-4" />
                </span>
                <span className="break-all">{CONTACT_EMAIL}</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={400}>
              <a
                href={siteConfig.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactLinkClass} ${socialBrand.instagram.hoverClassName}`}
              >
                <span
                  className={`${contactIconClass} ${socialBrand.instagram.className}`}
                >
                  <InstagramIcon className="h-4 w-4" />
                </span>
                <span className="break-words">{siteConfig.instagramHandle}</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={430}>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactLinkClass} ${socialBrand.linkedin.hoverClassName}`}
              >
                <span
                  className={`${contactIconClass} ${socialBrand.linkedin.className}`}
                >
                  <LinkedInIcon className="h-4 w-4" />
                </span>
                <span className="break-words">LinkedIn</span>
              </a>
            </Reveal>
            <Reveal as="li" delay={460}>
              <a
                href={siteConfig.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className={`${contactLinkClass} ${socialBrand.facebook.hoverClassName}`}
              >
                <span
                  className={`${contactIconClass} ${socialBrand.facebook.className}`}
                >
                  <FacebookIcon className="h-4 w-4" />
                </span>
                <span className="break-words">Facebook</span>
              </a>
            </Reveal>
            <Reveal
              as="li"
              delay={490}
              className={`${contactLinkClass} ${contactBrand.location.hoverClassName}`}
            >
              <span
                className={`${contactIconClass} ${contactBrand.location.className}`}
              >
                <LocationIcon className="h-4 w-4" />
              </span>
              <span className="max-w-xs break-words leading-relaxed">
                {ADDRESS}
              </span>
            </Reveal>
          </ul>
        </div>
      </div>
    </section>
  );
}

"use client";

import { Mail, Phone } from "lucide-react";
import Link from "next/link";
import { SignatureMark } from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { getWhatsAppUrl, siteConfig } from "@/data/siteConfig";

export function Footer() {
  const { footer } = landingContent;
  const whatsappUrl = getWhatsAppUrl();

  return (
    <footer className="bg-brand-navy text-brand-ivory pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-brand-gold/20 items-start">
          <div className="md:col-span-5 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-5 w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
              aria-label={`${siteConfig.founderName} — ${siteConfig.brandName}`}
            >
              {/* Standard img required: SVG logos contain internal masks */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={siteConfig.media.logos.principalDorado}
                alt={`${siteConfig.founderName} — ${siteConfig.brandName}`}
                width={96}
                height={96}
                className="w-20 h-20 object-contain shrink-0"
              />
              <SignatureMark
                theme="gold"
                size="sm"
                showSubtitle
                align="left"
              />
            </Link>

            <p className="font-sans text-xs uppercase tracking-[0.18em] text-brand-gold">
              {footer.lockup}
            </p>
            <p className="font-sans text-sm font-light text-brand-ivory/80 max-w-md leading-relaxed">
              {footer.positioningLine}
            </p>
            <p className="font-serif italic text-lg text-brand-gold">
              {footer.tagline}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold mb-4">
              {siteConfig.brandName}
            </p>
            <ul className="space-y-2.5">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="font-sans text-xs uppercase tracking-[0.16em] text-brand-ivory/80 hover:text-brand-gold transition-colors duration-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3.5">
            <p className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold mb-4">
              {footer.roleTitle}
            </p>

            <a
              href={siteConfig.contact.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-sans text-sm text-brand-ivory/85 hover:text-brand-gold transition-colors duration-300"
            >
              <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-brand-taupe">
                IG
              </span>
              <span>{siteConfig.contact.instagramHandle}</span>
            </a>

            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="flex items-center gap-3 font-sans text-sm text-brand-ivory/85 hover:text-brand-gold transition-colors duration-300"
            >
              <Mail
                className="w-4 h-4 text-brand-gold shrink-0"
                aria-hidden="true"
              />
              <span>{siteConfig.contact.email}</span>
            </a>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 font-sans text-sm text-brand-ivory/85 hover:text-brand-gold transition-colors duration-300"
            >
              <Phone
                className="w-4 h-4 text-brand-gold shrink-0"
                aria-hidden="true"
              />
              <span>{siteConfig.contact.whatsappDisplay}</span>
            </a>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="font-sans text-xs text-brand-taupe">
            {footer.copyright}
          </p>

          <div className="flex flex-wrap items-center gap-6">
            {footer.legalLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="font-sans text-xs text-brand-taupe hover:text-brand-gold transition-colors duration-300"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

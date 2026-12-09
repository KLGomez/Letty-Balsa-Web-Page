"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import {
  BrandButton,
  EditorialHeading,
  SectionDivider,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function HomeProgramsSummarySection() {
  const { programsSummary } = landingContent.homeSummary;

  return (
    <section className="bg-brand-navy-elevated text-brand-white py-14 sm:py-18 border-b border-brand-gold/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={programsSummary.eyebrow}
          rightLabel={siteConfig.methodName}
          theme="dark"
          className="mb-10"
        />

        <Reveal>
          <EditorialHeading
            theme="dark"
            prefix={programsSummary.headline.prefix}
            accent={programsSummary.headline.accent}
            suffix={programsSummary.headline.suffix}
            subtitle={programsSummary.subheadline}
          />
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {programsSummary.coreCards.map((card, idx) => {
            const isHighlighted = card.id === "elite-voice";

            return (
              <Reveal key={card.id} delay={idx * 0.05}>
                <article
                  className={`h-full border p-6 flex flex-col justify-between transition-colors duration-300 ${
                    isHighlighted
                      ? "bg-brand-gold text-brand-navy border-brand-gold"
                      : "bg-brand-navy text-brand-white border-brand-gold/35"
                  }`}
                >
                  <div>
                    <p
                      className={`font-serif text-2xl sm:text-[1.75rem] leading-tight ${
                        isHighlighted ? "text-brand-navy" : "text-brand-gold"
                      }`}
                    >
                      {card.investment}
                    </p>
                    <h3
                      className={`mt-4 font-sans text-lg font-bold leading-snug ${
                        isHighlighted ? "text-brand-navy" : "text-brand-white"
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p
                      className={`mt-3 font-sans text-xs sm:text-sm leading-relaxed ${
                        isHighlighted
                          ? "text-brand-navy/90 font-normal"
                          : "text-brand-ivory/80 font-light"
                      }`}
                    >
                      {card.summary}
                    </p>
                  </div>

                  <div
                    className={`mt-6 pt-5 border-t ${
                      isHighlighted
                        ? "border-brand-navy/20"
                        : "border-brand-gold/20"
                    }`}
                  >
                    <BrandButton
                      variant={isHighlighted ? "outline-navy" : "outline-gold"}
                      size="sm"
                      fullWidth
                      href={card.href}
                      icon={
                        <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                      }
                    >
                      {card.ctaLabel}
                    </BrandButton>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-8 pt-6 border-t border-brand-gold/20 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-gold shrink-0">
              {programsSummary.complementaryLabel}
            </span>

            <div className="flex flex-wrap items-center gap-3">
              {programsSummary.complementaryLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="inline-flex items-center gap-2 border border-brand-gold/30 bg-brand-navy px-3.5 py-2 font-sans text-xs text-brand-ivory/85 hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
                >
                  <span>{item.label}</span>
                  <ArrowRight className="w-3 h-3 text-brand-gold" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

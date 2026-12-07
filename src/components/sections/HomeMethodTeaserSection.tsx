"use client";

import { ArrowRight } from "lucide-react";
import { BrandButton, SectionDivider } from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function HomeMethodTeaserSection() {
  const { methodTeaser } = landingContent.homeSummary;

  return (
    <section className="bg-brand-navy text-brand-white py-14 sm:py-18 border-b border-brand-gold/25">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={methodTeaser.eyebrow}
          rightLabel={siteConfig.brandName.toUpperCase()}
          theme="dark"
          className="mb-10"
        />

        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
          <Reveal>
            <h2 className="font-sans text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-brand-white">
              {methodTeaser.headline}
            </h2>
            <p className="mt-3 max-w-2xl font-sans text-sm sm:text-base font-light leading-relaxed text-brand-ivory/80">
              {methodTeaser.subheadline}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <BrandButton
              variant="outline-gold"
              size="md"
              href={methodTeaser.ctaHref}
              icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
              className="shrink-0"
            >
              {methodTeaser.ctaLabel}
            </BrandButton>
          </Reveal>
        </div>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {methodTeaser.layers.map((layer, idx) => (
            <Reveal key={layer.letter} delay={idx * 0.04}>
              <article className="h-full bg-brand-navy-elevated border border-brand-gold/30 p-5 flex flex-col">
                <span className="font-serif text-4xl sm:text-5xl leading-none text-brand-gold">
                  {layer.letter}
                </span>
                <h3 className="mt-3 font-sans text-xs font-semibold uppercase tracking-[0.14em] text-brand-white">
                  {layer.label}
                </h3>
                <p className="mt-2 font-sans text-xs sm:text-sm font-light leading-relaxed text-brand-ivory/80">
                  {layer.summary}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

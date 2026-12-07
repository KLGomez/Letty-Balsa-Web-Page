"use client";

import { ArrowRight } from "lucide-react";
import {
  BrandButton,
  EditorialHeading,
  SectionDivider,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function HomePainCostSection() {
  const { painCost } = landingContent.homeSummary;

  return (
    <section className="bg-brand-ivory text-brand-navy py-14 sm:py-18 border-b border-brand-sand">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={painCost.eyebrow}
          rightLabel={siteConfig.methodName}
          theme="light"
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <Reveal>
              <EditorialHeading
                theme="light"
                prefix={painCost.headline.prefix}
                accent={painCost.headline.accent}
                suffix={painCost.headline.suffix}
              />
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.06}>
              <p className="font-sans text-sm sm:text-base leading-relaxed text-brand-navy/85">
                {painCost.lead}
              </p>
            </Reveal>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-5">
          {painCost.costBullets.map((bullet, idx) => (
            <Reveal key={bullet.number} delay={idx * 0.05}>
              <article className="h-full bg-brand-cream border border-brand-sand border-t-2 border-t-brand-gold p-6 flex flex-col gap-3">
                <span className="font-serif text-3xl text-brand-gold leading-none">
                  {bullet.number}
                </span>
                <p className="font-sans text-sm sm:text-[15px] leading-relaxed text-brand-navy/90">
                  {bullet.text}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-8 pt-6 border-t border-brand-sand flex justify-start">
            <BrandButton
              variant="outline-navy"
              size="md"
              href={painCost.ctaHref}
              icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
            >
              {painCost.ctaLabel}
            </BrandButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

"use client";

import {
  ArchitecturalFrame,
  EditorialHeading,
  SectionDivider,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function PainAndCostSection() {
  const { pain, cost } = landingContent;

  return (
    <>
      {/* SECCIÓN 02 · DOLOR DE IDENTIDAD & MECANISMO NEUROFISIOLÓGICO (#F2EBDD) */}
      <section
        id={pain.id}
        className="bg-brand-ivory text-brand-navy py-20 sm:py-28 border-b border-brand-sand"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionDivider
            label={pain.eyebrow}
            rightLabel={siteConfig.methodName}
            theme="light"
            className="mb-12 sm:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <Reveal>
                <EditorialHeading
                  theme="light"
                  prefix={pain.headline.prefix}
                  accent={pain.headline.accent}
                  suffix={pain.headline.suffix}
                />
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-8 space-y-5 font-sans text-base leading-relaxed text-brand-navy/85">
                  {pain.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.12}>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold mb-6">
                  {pain.neuroExplanationTitle}
                </p>

                <div className="space-y-4">
                  {pain.neuroSteps.map((step) => (
                    <div
                      key={step.index}
                      className="bg-brand-cream border border-brand-sand border-t-2 border-t-brand-gold p-6 sm:p-7"
                    >
                      <div className="flex items-baseline gap-4">
                        <span className="font-serif text-3xl text-brand-gold leading-none shrink-0">
                          {step.index}
                        </span>
                        <div>
                          <h3 className="font-sans text-base sm:text-lg font-semibold text-brand-navy">
                            {step.title}
                          </h3>
                          <p className="mt-2 font-sans text-sm leading-relaxed text-brand-navy/80">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 border-l-2 border-brand-gold pl-5 py-1">
                  <p className="font-serif italic text-xl sm:text-2xl text-brand-navy leading-snug">
                    {pain.closingStatement}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 03 · COSTO REAL DE NO RESOLVERLO (#151B27) */}
      <section
        id={cost.id}
        className="bg-brand-navy text-brand-white py-20 sm:py-28 border-b border-brand-gold/25"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionDivider
            label={cost.eyebrow}
            rightLabel={siteConfig.brandName.toUpperCase()}
            theme="dark"
            className="mb-12 sm:mb-16"
          />

          <Reveal>
            <ArchitecturalFrame
              theme="dark"
              elevated
              cornerSize="lg"
              padding="lg"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
                <div className="lg:col-span-5 flex flex-col justify-between">
                  <EditorialHeading
                    theme="dark"
                    prefix={cost.headline.prefix}
                    accent={cost.headline.accent}
                    suffix={cost.headline.suffix}
                    subtitle={cost.subheadline}
                  />

                  <div className="mt-8 lg:mt-12 pt-6 border-t border-brand-gold/30">
                    <p className="font-serif italic text-xl sm:text-2xl text-brand-gold leading-snug">
                      {cost.closingStatement}
                    </p>
                  </div>
                </div>

                <div className="lg:col-span-7 divide-y divide-brand-gold/20 border-t border-b border-brand-gold/20">
                  {cost.scenarios.map((scenario) => (
                    <div
                      key={scenario.index}
                      className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-6"
                    >
                      <span className="font-serif text-2xl sm:text-3xl text-brand-gold shrink-0">
                        {scenario.index}
                      </span>
                      <div className="flex-1">
                        <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                          {scenario.label}
                        </h3>
                        <p className="mt-1.5 font-sans text-sm sm:text-base font-light text-brand-ivory/90 leading-relaxed">
                          {scenario.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ArchitecturalFrame>
          </Reveal>
        </div>
      </section>
    </>
  );
}

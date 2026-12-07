"use client";

import { ArrowRight } from "lucide-react";
import { useAppShell } from "@/components/AppShellContext";
import { BrandButton, EditorialHeading, SectionDivider } from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function AudienceFilterSection() {
  const { openAdmission } = useAppShell();
  const { audience, programs } = landingContent;

  return (
    <>
      {/* SECCIÓN 06 · PARA QUIÉN ES (#F2EBDD) */}
      <section
        id={audience.id}
        className="scroll-mt-24 bg-brand-ivory text-brand-navy py-20 sm:py-28 border-b border-brand-sand"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionDivider
            label={audience.eyebrow}
            rightLabel={siteConfig.methodName}
            theme="light"
            className="mb-12 sm:mb-16"
          />

          <Reveal>
            <EditorialHeading
              theme="light"
              prefix={audience.headline.prefix}
              accent={audience.headline.accent}
              suffix={audience.headline.suffix}
              subtitle={audience.intro}
            />
          </Reveal>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {audience.personas.map((persona, idx) => (
              <Reveal key={persona.number} delay={idx * 0.05}>
                <article className="h-full bg-brand-cream border border-brand-sand p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-baseline justify-between gap-4 border-b border-brand-sand pb-4">
                      <span className="font-serif text-4xl text-brand-gold leading-none">
                        {persona.number}
                      </span>
                      <span className="font-sans text-[10px] font-medium uppercase tracking-[0.18em] text-brand-taupe text-right">
                        {siteConfig.methodName}
                      </span>
                    </div>

                    <h3 className="mt-5 font-sans text-lg sm:text-xl font-bold text-brand-navy">
                      {persona.title}
                    </h3>

                    <p className="mt-3 font-sans text-sm leading-relaxed text-brand-navy/85">
                      {persona.scenario}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-brand-sand">
                    <p className="font-serif italic text-lg sm:text-xl text-brand-navy border-l-2 border-brand-gold pl-3.5 leading-snug">
                      {persona.anchorPhrase}
                    </p>
                    <p className="mt-4 font-sans text-[11px] uppercase tracking-[0.14em] text-brand-taupe leading-relaxed">
                      {persona.recommendedPath}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-12 pt-8 border-t border-brand-sand max-w-3xl">
              <p className="font-serif italic text-xl sm:text-2xl text-brand-navy leading-snug">
                {audience.closingNote}
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECCIÓN 07 · HONESTIDAD OPERATIVA: PARA QUIÉN NO ES (#151B27) */}
      <section className="bg-brand-navy text-brand-white py-20 sm:py-24 border-b border-brand-gold/25">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionDivider
            label={audience.notFor.eyebrow}
            rightLabel={siteConfig.brandName.toUpperCase()}
            theme="dark"
            className="mb-12 sm:mb-16"
          />

          <Reveal>
            <EditorialHeading
              theme="dark"
              prefix={audience.notFor.headline.prefix}
              accent={audience.notFor.headline.accent}
              suffix={audience.notFor.headline.suffix}
              subtitle={audience.notFor.subheadline}
            />
          </Reveal>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {audience.notFor.items.map((item, idx) => (
              <Reveal key={item.statement} delay={idx * 0.06}>
                <div className="h-full bg-brand-navy-elevated border border-brand-gold/25 p-7 sm:p-8 flex flex-col justify-between">
                  <div>
                    <span className="font-serif text-2xl text-brand-gold leading-none">
                      0{idx + 1}
                    </span>
                    <h3 className="mt-3 font-sans text-base sm:text-lg font-semibold text-brand-white">
                      {item.statement}
                    </h3>
                    <p className="mt-3 font-sans text-sm font-light leading-relaxed text-brand-ivory/80">
                      {item.explanation}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-10 pt-8 border-t border-brand-gold/20 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
              <div>
                <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                  {programs.voiceFoundations.tier}
                </p>
                <p className="mt-1.5 font-sans text-sm sm:text-base text-brand-ivory/85">
                  {programs.voiceFoundations.title} ·{" "}
                  {programs.voiceFoundations.targetLevel} ·{" "}
                  {programs.voiceFoundations.investment}
                </p>
              </div>

              <BrandButton
                variant="outline-gold"
                size="md"
                icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                onClick={() => openAdmission(programs.voiceFoundations.id)}
              >
                {programs.voiceFoundations.ctaLabel}
              </BrandButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

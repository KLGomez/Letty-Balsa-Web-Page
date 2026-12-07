"use client";

import Image from "next/image";
import {
  EditorialHeading,
  SectionDivider,
  SignatureMark,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function ResultsAndAboutSection() {
  const { results, about } = landingContent;

  return (
    <>
      {/* SECCIÓN 01 · SOBRE LETTY BALSA (#F2EBDD) */}
      <section
        id={about.id}
        className="scroll-mt-24 bg-brand-ivory text-brand-navy py-20 sm:py-28 border-b border-brand-sand"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionDivider
            label={about.eyebrow}
            rightLabel={about.experienceYears.toUpperCase()}
            theme="light"
            className="mb-12 sm:mb-16"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <Reveal>
                <figure className="flex flex-col">
                  <div className="relative aspect-[2/3] w-full max-w-md mx-auto overflow-hidden border border-brand-gold/60 bg-brand-cream">
                    <Image
                      src={siteConfig.media.lettyPortrait}
                      alt={`${about.name} · ${about.roleTitle}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 420px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-4 max-w-md mx-auto w-full flex items-center justify-between gap-4 border-t border-brand-sand pt-3">
                    <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-navy">
                      {about.name} · {about.roleTitle}
                    </span>
                    <span className="font-sans text-[11px] uppercase tracking-[0.18em] text-brand-gold shrink-0">
                      {about.experienceYears}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal delay={0.08}>
                <EditorialHeading
                  theme="light"
                  prefix={about.headline.prefix}
                  accent={about.headline.accent}
                  suffix={about.headline.suffix}
                />

                <div className="mt-7 space-y-4 font-sans text-base leading-relaxed text-brand-navy/85">
                  {about.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-9 grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {about.pillars.map((pillar) => (
                    <div
                      key={pillar.title}
                      className="bg-brand-cream border border-brand-sand border-t-2 border-t-brand-gold p-5"
                    >
                      <h3 className="font-sans text-xs font-bold uppercase tracking-[0.16em] text-brand-navy">
                        {pillar.title}
                      </h3>
                      <p className="mt-2.5 font-sans text-xs sm:text-sm leading-relaxed text-brand-navy/80">
                        {pillar.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <div className="mt-10 pt-8 border-t border-brand-sand flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
                  <div className="space-y-1.5">
                    {about.anchorQuotes.map((quote) => (
                      <p
                        key={quote}
                        className="font-serif italic text-lg text-brand-navy/90"
                      >
                        {quote}
                      </p>
                    ))}
                  </div>

                  <SignatureMark
                    theme="dark"
                    size="md"
                    showSubtitle
                    align="left"
                    className="shrink-0"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* SECCIÓN 02 · RESULTADOS VERIFICABLES (#151B27) */}
      <section
        id={results.id}
        className="scroll-mt-24 bg-brand-navy text-brand-white py-20 sm:py-28 border-b border-brand-gold/25"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionDivider
            label={results.eyebrow}
            rightLabel={siteConfig.methodName}
            theme="dark"
            className="mb-12 sm:mb-16"
          />

          <Reveal>
            <EditorialHeading
              theme="dark"
              prefix={results.headline.prefix}
              accent={results.headline.accent}
              suffix={results.headline.suffix}
              subtitle={results.subheadline}
            />
          </Reveal>

          <div className="mt-12 sm:mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {results.outcomes.map((outcome, idx) => (
              <Reveal key={outcome.index} delay={idx * 0.05}>
                <article className="h-full bg-brand-navy-elevated border border-brand-gold/25 p-7 sm:p-8 flex flex-col">
                  <span className="font-serif text-4xl text-brand-gold leading-none">
                    {outcome.index}
                  </span>
                  <h3 className="mt-4 font-sans text-lg font-bold text-brand-white">
                    {outcome.title}
                  </h3>
                  <p className="mt-3 font-sans text-sm font-light leading-relaxed text-brand-ivory/85">
                    {outcome.description}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.12}>
            <div className="mt-12 border border-brand-gold/40 bg-brand-navy-elevated/80 p-7 sm:p-9">
              <p className="font-serif italic text-xl sm:text-2xl text-brand-gold leading-snug max-w-4xl">
                {results.closingInsight}
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

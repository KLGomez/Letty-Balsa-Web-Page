"use client";

import { ArrowRight } from "lucide-react";
import { useAppShell } from "@/components/AppShellContext";
import {
  ArchitecturalFrame,
  BrandButton,
  EditorialHeading,
  SectionDivider,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function ProgramsSection() {
  const { openAdmission } = useAppShell();
  const { programs } = landingContent;
  const {
    eliteVoice,
    oneToOnePackages,
    emergencySessions,
    executiveStrategyDivision,
    voiceFoundations,
    fluencyKits,
  } = programs;

  return (
    <section
      id={programs.id}
      className="scroll-mt-24 bg-brand-navy text-brand-white py-20 sm:py-28 border-b border-brand-gold/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={programs.eyebrow}
          rightLabel={siteConfig.methodName}
          theme="dark"
          className="mb-12 sm:mb-16"
        />

        <Reveal>
          <EditorialHeading
            theme="dark"
            prefix={programs.headline.prefix}
            accent={programs.headline.accent}
            suffix={programs.headline.suffix}
            subtitle={programs.subheadline}
          />
        </Reveal>

        {/* 1. ELITE VOICE — 30 DÍAS */}
        <Reveal delay={0.08}>
          <div id={eliteVoice.id} className="scroll-mt-24 mt-12 sm:mt-16">
            <ArchitecturalFrame
              theme="dark"
              elevated
              cornerSize="lg"
              padding="lg"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 pb-8 border-b border-brand-gold/25">
                <div className="max-w-2xl">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                    {eliteVoice.tier}
                  </span>
                  <h3 className="mt-3 font-sans text-2xl sm:text-4xl font-bold text-brand-white tracking-[-0.02em]">
                    {eliteVoice.title}
                  </h3>
                  <p className="mt-2 font-serif italic text-xl sm:text-2xl text-brand-gold">
                    {eliteVoice.subtitle}
                  </p>
                  <p className="mt-4 font-sans text-sm sm:text-base font-light leading-relaxed text-brand-ivory/85">
                    {eliteVoice.description}
                  </p>
                </div>

                <div className="lg:text-right shrink-0 border-t lg:border-t-0 lg:border-l border-brand-gold/25 pt-5 lg:pt-0 lg:pl-8">
                  <p className="font-serif text-3xl sm:text-4xl text-brand-gold leading-none">
                    {eliteVoice.investment}
                  </p>
                  <p className="mt-3 font-sans text-xs uppercase tracking-[0.18em] text-brand-ivory">
                    {eliteVoice.duration}
                  </p>
                  <p className="mt-2 font-sans text-xs font-light text-brand-ivory/75 max-w-xs lg:ml-auto">
                    {eliteVoice.paymentScheme}
                  </p>
                  <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.15em] text-brand-taupe max-w-xs lg:ml-auto">
                    {eliteVoice.prerequisite}
                  </p>
                </div>
              </div>

              {/* 4 Stages */}
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {eliteVoice.stages.map((stage) => (
                  <div
                    key={stage.stage}
                    className="bg-brand-navy border border-brand-gold/25 p-5 flex flex-col"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                        {stage.stage}
                      </span>
                      <span className="font-sans text-[10px] uppercase tracking-[0.18em] text-brand-taupe">
                        {stage.timeframe}
                      </span>
                    </div>
                    <h4 className="mt-2.5 font-sans text-base font-bold tracking-[0.06em] text-brand-white">
                      {stage.name}
                    </h4>
                    <p className="mt-2 font-sans text-xs sm:text-sm font-light leading-relaxed text-brand-ivory/80">
                      {stage.focus}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pack 29 & Pack 30 + Includes */}
              <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 pt-8 border-t border-brand-gold/25 items-start">
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {eliteVoice.finalPacks.map((pack) => (
                    <div
                      key={pack.code}
                      className="bg-brand-navy border border-brand-gold/50 p-5"
                    >
                      <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                        {pack.code}
                      </span>
                      <h4 className="mt-2 font-sans text-sm font-semibold text-brand-white">
                        {pack.officialName}
                      </h4>
                      <p className="mt-2 font-sans text-xs font-light leading-relaxed text-brand-ivory/80">
                        {pack.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="lg:col-span-5 flex flex-col justify-between h-full gap-6">
                  <ul className="space-y-2.5">
                    {eliteVoice.includes.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 font-sans text-xs sm:text-sm font-light text-brand-ivory/85 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-3 bg-brand-gold shrink-0"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div>
                    <BrandButton
                      variant="primary"
                      size="md"
                      fullWidth
                      icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                      onClick={() => openAdmission(eliteVoice.id)}
                    >
                      {eliteVoice.ctaLabel}
                    </BrandButton>
                  </div>
                </div>
              </div>
            </ArchitecturalFrame>
          </div>
        </Reveal>

        {/* 2. STRATEGIC TRAINING FRAMEWORK — PAQUETES 1:1 (10 / 20 / 30 HORAS) */}
        <div
          id={oneToOnePackages.id}
          className="scroll-mt-24 mt-20 sm:mt-24 pt-16 border-t border-brand-gold/25"
        >
          <Reveal>
            <div className="max-w-3xl mb-12">
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-brand-white tracking-[-0.02em]">
                {oneToOnePackages.title}
              </h3>
              <p className="mt-3 font-sans text-base font-light text-brand-ivory/80 leading-relaxed">
                {oneToOnePackages.subtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
            {oneToOnePackages.items.map((pkg, idx) => {
              const isFeatured = pkg.featured;

              return (
                <Reveal key={pkg.id} delay={idx * 0.06}>
                  <article
                    className={`h-full border p-7 sm:p-9 flex flex-col justify-between transition-colors duration-300 ${
                      isFeatured
                        ? "bg-brand-gold text-brand-navy border-brand-gold"
                        : "bg-brand-navy-elevated text-brand-white border-brand-gold/35"
                    }`}
                  >
                    <div>
                      <div
                        className={`flex items-baseline justify-between gap-4 pb-5 border-b ${
                          isFeatured
                            ? "border-brand-navy/25"
                            : "border-brand-gold/25"
                        }`}
                      >
                        <span
                          className={`font-sans text-xs font-bold uppercase tracking-[0.22em] ${
                            isFeatured ? "text-brand-navy" : "text-brand-gold"
                          }`}
                        >
                          0{idx + 1} · 1:1 PERSONALIZADO
                        </span>
                        <span
                          className={`font-sans text-[11px] uppercase tracking-[0.16em] ${
                            isFeatured
                              ? "text-brand-navy/80"
                              : "text-brand-taupe"
                          }`}
                        >
                          {pkg.window}
                        </span>
                      </div>

                      <p
                        className={`mt-6 font-serif text-4xl sm:text-[2.75rem] leading-none ${
                          isFeatured ? "text-brand-navy" : "text-brand-gold"
                        }`}
                      >
                        {pkg.hours} horas
                      </p>

                      <h4
                        className={`mt-3 font-sans text-xl font-bold ${
                          isFeatured ? "text-brand-navy" : "text-brand-white"
                        }`}
                      >
                        {pkg.name}
                      </h4>

                      <p
                        className={`mt-3 font-sans text-xs uppercase tracking-[0.16em] ${
                          isFeatured
                            ? "text-brand-navy/80"
                            : "text-brand-ivory/70"
                        }`}
                      >
                        {pkg.paymentScheme}
                      </p>

                      <p
                        className={`mt-6 font-sans text-sm leading-relaxed ${
                          isFeatured
                            ? "text-brand-navy/90 font-normal"
                            : "text-brand-ivory/85 font-light"
                        }`}
                      >
                        {pkg.idealFor}
                      </p>
                    </div>

                    <div className="mt-8 pt-6 border-t border-current/15">
                      <BrandButton
                        variant={isFeatured ? "outline-navy" : "outline-gold"}
                        size="md"
                        fullWidth
                        icon={
                          <ArrowRight className="w-4 h-4" aria-hidden="true" />
                        }
                        onClick={() => openAdmission(pkg.id)}
                      >
                        {pkg.ctaLabel}
                      </BrandButton>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* 3. INTERVENCIÓN DE URGENCIA Y LÍNEAS ESPECIALIZADAS */}
        <div className="mt-20 sm:mt-24 pt-16 border-t border-brand-gold/25 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Emergency Sessions */}
          <Reveal>
            <article
              id={emergencySessions.id}
              className="scroll-mt-24 h-full bg-brand-navy-elevated border border-brand-gold/30 p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-brand-gold/20">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                    {emergencySessions.tier}
                  </span>
                  <span className="font-serif text-2xl text-brand-gold">
                    {emergencySessions.investment}
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-bold text-brand-white">
                  {emergencySessions.title}
                </h3>
                <p className="mt-1.5 font-serif italic text-lg text-brand-gold">
                  {emergencySessions.subtitle}
                </p>

                <p className="mt-4 font-sans text-sm font-light leading-relaxed text-brand-ivory/85">
                  {emergencySessions.description}
                </p>

                <div className="mt-5 border-l-2 border-brand-gold pl-4">
                  <p className="font-sans text-xs sm:text-sm font-medium text-brand-ivory">
                    {emergencySessions.includesProtocol}
                  </p>
                </div>

                <ul className="mt-5 space-y-2">
                  {emergencySessions.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm font-light text-brand-ivory/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-3 bg-brand-gold shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-brand-gold/15 flex flex-col gap-1 font-sans text-[11px] uppercase tracking-[0.14em] text-brand-taupe">
                  <span>{emergencySessions.bookingWindow}</span>
                  <span>{emergencySessions.paymentPolicy}</span>
                </div>
              </div>

              <div className="mt-8">
                <BrandButton
                  variant="outline-gold"
                  size="md"
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  onClick={() => openAdmission(emergencySessions.id)}
                >
                  {emergencySessions.ctaLabel}
                </BrandButton>
              </div>
            </article>
          </Reveal>

          {/* Executive Strategy Division */}
          <Reveal delay={0.06}>
            <article
              id={executiveStrategyDivision.id}
              className="scroll-mt-24 h-full bg-brand-navy-elevated border border-brand-gold/30 p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-brand-gold/20">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                    {executiveStrategyDivision.tier}
                  </span>
                  <span className="font-serif text-2xl text-brand-gold">
                    {executiveStrategyDivision.investment}
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-bold text-brand-white">
                  {executiveStrategyDivision.title}
                </h3>

                <div className="mt-2 space-y-1">
                  {executiveStrategyDivision.anchorQuotes.map((quote) => (
                    <p
                      key={quote}
                      className="font-serif italic text-lg text-brand-gold leading-snug"
                    >
                      {quote}
                    </p>
                  ))}
                </div>

                <p className="mt-4 font-sans text-sm font-light leading-relaxed text-brand-ivory/85">
                  {executiveStrategyDivision.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {executiveStrategyDivision.workAreas.map((area) => (
                    <li
                      key={area}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm font-light text-brand-ivory/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-3 bg-brand-gold shrink-0"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>

                <p className="mt-5 pt-4 border-t border-brand-gold/15 font-sans text-[11px] uppercase tracking-[0.14em] text-brand-taupe">
                  {executiveStrategyDivision.prerequisite}
                </p>
              </div>

              <div className="mt-8">
                <BrandButton
                  variant="outline-gold"
                  size="md"
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  onClick={() => openAdmission(executiveStrategyDivision.id)}
                >
                  {executiveStrategyDivision.ctaLabel}
                </BrandButton>
              </div>
            </article>
          </Reveal>

          {/* Voice Foundations */}
          <Reveal delay={0.1}>
            <article
              id={voiceFoundations.id}
              className="scroll-mt-24 h-full bg-brand-navy-elevated border border-brand-gold/30 p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-brand-gold/20">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                    {voiceFoundations.tier}
                  </span>
                  <span className="font-serif text-2xl text-brand-gold">
                    {voiceFoundations.investment}
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-bold text-brand-white">
                  {voiceFoundations.title}
                </h3>
                <p className="mt-1.5 font-sans text-xs uppercase tracking-[0.18em] text-brand-gold">
                  {voiceFoundations.targetLevel} · {voiceFoundations.format}
                </p>

                <p className="mt-4 font-sans text-sm font-light leading-relaxed text-brand-ivory/85">
                  {voiceFoundations.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {voiceFoundations.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm font-light text-brand-ivory/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-3 bg-brand-gold shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8">
                <BrandButton
                  variant="outline-gold"
                  size="md"
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  onClick={() => openAdmission(voiceFoundations.id)}
                >
                  {voiceFoundations.ctaLabel}
                </BrandButton>
              </div>
            </article>
          </Reveal>

          {/* Fluency Kits */}
          <Reveal delay={0.14}>
            <article
              id={fluencyKits.id}
              className="scroll-mt-24 h-full bg-brand-navy-elevated border border-brand-gold/30 p-7 sm:p-9 flex flex-col justify-between"
            >
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4 border-b border-brand-gold/20">
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                    {fluencyKits.tier}
                  </span>
                  <span className="font-serif text-2xl text-brand-gold">
                    {fluencyKits.investment}
                  </span>
                </div>

                <h3 className="mt-5 font-sans text-2xl font-bold text-brand-white">
                  {fluencyKits.title}
                </h3>
                <p className="mt-1.5 font-sans text-xs uppercase tracking-[0.18em] text-brand-taupe">
                  {fluencyKits.format}
                </p>

                <p className="mt-4 font-sans text-sm font-light leading-relaxed text-brand-ivory/85">
                  {fluencyKits.description}
                </p>

                <ul className="mt-5 space-y-2">
                  {fluencyKits.kitStructure.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 font-sans text-xs sm:text-sm font-light text-brand-ivory/80"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-3 bg-brand-gold shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-brand-gold/15 flex flex-wrap gap-2">
                  {fluencyKits.industries.map((industry) => (
                    <span
                      key={industry}
                      className="border border-brand-gold/30 bg-brand-navy px-2.5 py-1 font-sans text-[11px] text-brand-ivory/85"
                    >
                      {industry}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                <BrandButton
                  variant="outline-gold"
                  size="md"
                  fullWidth
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  onClick={() => openAdmission(fluencyKits.id)}
                >
                  {fluencyKits.ctaLabel}
                </BrandButton>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

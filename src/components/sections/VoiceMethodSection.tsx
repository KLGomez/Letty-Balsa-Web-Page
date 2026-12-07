"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import {
  ArchitecturalFrame,
  EditorialHeading,
  SectionDivider,
} from "@/components/ui";
import { landingContent, type VoiceLayerLetter } from "@/data/landingContent";
import { EDITORIAL_DURATION, EDITORIAL_EASE, Reveal } from "./Reveal";

export function VoiceMethodSection() {
  const { method } = landingContent;
  const [activeLetter, setActiveLetter] = useState<VoiceLayerLetter>("V");
  const shouldReduceMotion = useReducedMotion();

  const activeLayer =
    method.layers.find((layer) => layer.letter === activeLetter) ??
    method.layers[0];

  return (
    <section
      id={method.id}
      className="scroll-mt-24 bg-brand-navy text-brand-white py-20 sm:py-28 border-b border-brand-gold/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={method.eyebrow}
          rightLabel={method.methodName}
          theme="dark"
          className="mb-12 sm:mb-16"
        />

        {/* SECCIÓN 04 · 5 CAPAS V · O · I · C · E */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end mb-12 sm:mb-16">
          <div className="lg:col-span-6">
            <Reveal>
              <EditorialHeading
                theme="dark"
                eyebrow={method.methodName}
                prefix={method.layersHeadline.prefix}
                accent={method.layersHeadline.accent}
                suffix={method.layersHeadline.suffix}
              />
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <div className="space-y-4 font-sans text-sm sm:text-base font-light leading-relaxed text-brand-ivory/85">
                {method.introParagraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-4 font-serif italic text-lg text-brand-gold">
                {method.anchorQuote}
              </p>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.12}>
          <div
            role="tablist"
            aria-label={method.methodName}
            className="grid grid-cols-5 gap-2 sm:gap-3 mb-6"
          >
            {method.layers.map((layer) => {
              const isSelected = layer.letter === activeLayer.letter;
              return (
                <button
                  key={layer.letter}
                  type="button"
                  role="tab"
                  id={`voice-tab-${layer.letter}`}
                  aria-selected={isSelected}
                  aria-controls={`voice-panel-${layer.letter}`}
                  onClick={() => setActiveLetter(layer.letter)}
                  className={`group flex flex-col items-center justify-center py-4 px-2 sm:px-4 border transition-colors duration-300 cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold ${
                    isSelected
                      ? "bg-brand-gold text-brand-navy border-brand-gold"
                      : "bg-brand-navy-elevated text-brand-ivory border-brand-gold/25 hover:border-brand-gold/70"
                  }`}
                >
                  <span
                    className={`font-serif text-3xl sm:text-4xl leading-none ${
                      isSelected ? "text-brand-navy" : "text-brand-gold"
                    }`}
                  >
                    {layer.letter}
                  </span>
                  <span
                    className={`mt-2 hidden sm:block font-sans text-[10px] font-semibold uppercase tracking-[0.16em] text-center ${
                      isSelected ? "text-brand-navy" : "text-brand-ivory/80"
                    }`}
                  >
                    {layer.name}
                  </span>
                </button>
              );
            })}
          </div>

          <ArchitecturalFrame
            theme="dark"
            elevated
            cornerSize="lg"
            padding="lg"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={activeLayer.letter}
                role="tabpanel"
                id={`voice-panel-${activeLayer.letter}`}
                aria-labelledby={`voice-tab-${activeLayer.letter}`}
                initial={
                  shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 10 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={
                  shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -6 }
                }
                transition={{
                  duration: shouldReduceMotion ? 0 : EDITORIAL_DURATION * 0.6,
                  ease: EDITORIAL_EASE,
                }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-3 flex flex-col items-start lg:items-center lg:border-r lg:border-brand-gold/20 lg:pr-8">
                  <span className="font-serif text-7xl sm:text-8xl lg:text-[7.5rem] leading-none text-brand-gold select-none">
                    {activeLayer.letter}
                  </span>
                  <span className="mt-3 font-sans text-[10px] font-medium uppercase tracking-[0.22em] text-brand-taupe lg:text-center">
                    {activeLayer.predominantStage}
                  </span>
                </div>

                <div className="lg:col-span-9">
                  <h3 className="font-sans text-2xl sm:text-3xl font-bold text-brand-white">
                    {activeLayer.title}
                  </h3>
                  <p className="mt-2 font-serif italic text-xl text-brand-gold">
                    {activeLayer.summary}
                  </p>
                  <p className="mt-4 font-sans text-sm sm:text-base font-light leading-relaxed text-brand-ivory/85 max-w-3xl">
                    {activeLayer.executiveDescription}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {activeLayer.featuredTechniques.map((technique) => (
                      <span
                        key={technique}
                        className="border border-brand-gold/40 bg-brand-navy px-3.5 py-1.5 font-sans text-[11px] font-medium tracking-[0.12em] text-brand-ivory"
                      >
                        {technique}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </ArchitecturalFrame>
        </Reveal>

        {/* SECCIÓN 05 · TRES NIVELES SIMULTÁNEOS DE INTERVENCIÓN */}
        <div className="mt-20 sm:mt-24 pt-16 border-t border-brand-gold/25">
          <Reveal>
            <div className="max-w-3xl mb-12">
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-brand-white tracking-[-0.02em]">
                {method.interventionTitle}
              </h3>
              <p className="mt-3 font-sans text-base font-light text-brand-ivory/80 leading-relaxed">
                {method.interventionSubtitle}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {method.interventionLevels.map((level, idx) => (
              <Reveal key={level.code} delay={idx * 0.06}>
                <div className="h-full bg-brand-navy-elevated border border-brand-gold/25 border-t-2 border-t-brand-gold p-7 sm:p-8 flex flex-col">
                  <span className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                    {level.code}
                  </span>
                  <h4 className="mt-3 font-sans text-xl font-bold text-brand-white">
                    {level.title}
                  </h4>
                  <p className="mt-1.5 font-serif italic text-lg text-brand-gold">
                    {level.subtitle}
                  </p>
                  <p className="mt-4 font-sans text-sm font-light leading-relaxed text-brand-ivory/85">
                    {level.description}
                  </p>

                  <ul className="mt-6 pt-5 border-t border-brand-gold/20 space-y-2.5">
                    {level.focuses.map((focus) => (
                      <li
                        key={focus}
                        className="flex items-start gap-3 font-sans text-xs sm:text-sm text-brand-ivory/90 leading-relaxed"
                      >
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1 w-3 bg-brand-gold shrink-0"
                        />
                        <span>{focus}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

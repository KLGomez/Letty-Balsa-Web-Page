"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useId, useState } from "react";
import { EditorialHeading, SectionDivider } from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { EDITORIAL_DURATION, EDITORIAL_EASE, Reveal } from "./Reveal";

export function TermsAndFaqSection() {
  const { termsAndFaq } = landingContent;
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const baseId = useId();
  const shouldReduceMotion = useReducedMotion();

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id={termsAndFaq.id}
      className="scroll-mt-24 bg-brand-cream text-brand-navy py-20 sm:py-28 border-b border-brand-sand"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={termsAndFaq.eyebrow}
          rightLabel={siteConfig.methodName}
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <Reveal>
          <EditorialHeading
            theme="light"
            prefix={termsAndFaq.headline.prefix}
            accent={termsAndFaq.headline.accent}
            suffix={termsAndFaq.headline.suffix}
            subtitle={termsAndFaq.subheadline}
          />
        </Reveal>

        {/* Engagement Terms */}
        <div className="mt-12 sm:mt-16">
          <Reveal>
            <h3 className="font-sans text-xs font-semibold uppercase tracking-[0.22em] text-brand-gold mb-6">
              {termsAndFaq.engagementTermsTitle}
            </h3>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {termsAndFaq.engagementTerms.map((term, idx) => (
              <Reveal key={term.number} delay={idx * 0.05}>
                <article className="h-full bg-brand-ivory border border-brand-sand border-t-2 border-t-brand-gold p-6 flex flex-col">
                  <span className="font-serif text-3xl text-brand-gold leading-none">
                    {term.number}
                  </span>
                  <h4 className="mt-3 font-sans text-sm sm:text-base font-bold text-brand-navy">
                    {term.title}
                  </h4>
                  <p className="mt-3 font-sans text-xs sm:text-sm leading-relaxed text-brand-navy/80">
                    {term.summary}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Accessible FAQ Accordion */}
        <div
          id="faq"
          className="scroll-mt-24 mt-16 sm:mt-20 pt-14 border-t border-brand-sand grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
        >
          <div className="lg:col-span-4">
            <Reveal>
              <h3 className="font-sans text-2xl sm:text-3xl font-bold text-brand-navy tracking-[-0.02em]">
                {termsAndFaq.faqTitle}
              </h3>
            </Reveal>
          </div>

          <div className="lg:col-span-8 divide-y divide-brand-sand border-t border-b border-brand-sand">
            {termsAndFaq.faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              const buttonId = `${baseId}-faq-btn-${idx}`;
              const panelId = `${baseId}-faq-panel-${idx}`;

              return (
                <div key={faq.question} className="py-2">
                  <button
                    type="button"
                    id={buttonId}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => toggleItem(idx)}
                    className="w-full py-4 flex items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-brand-gold"
                  >
                    <span className="font-sans text-base sm:text-lg font-semibold text-brand-navy">
                      {faq.question}
                    </span>
                    <span
                      aria-hidden="true"
                      className="shrink-0 w-7 h-7 border border-brand-gold/60 inline-flex items-center justify-center text-brand-navy"
                    >
                      {isOpen ? (
                        <Minus className="w-3.5 h-3.5" />
                      ) : (
                        <Plus className="w-3.5 h-3.5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        initial={
                          shouldReduceMotion
                            ? { opacity: 1 }
                            : { opacity: 0, height: 0 }
                        }
                        animate={{ opacity: 1, height: "auto" }}
                        exit={
                          shouldReduceMotion
                            ? { opacity: 0 }
                            : { opacity: 0, height: 0 }
                        }
                        transition={{
                          duration: shouldReduceMotion
                            ? 0
                            : EDITORIAL_DURATION * 0.55,
                          ease: EDITORIAL_EASE,
                        }}
                        className="overflow-hidden"
                      >
                        <p className="pb-5 pr-8 font-sans text-sm sm:text-base leading-relaxed text-brand-navy/80">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

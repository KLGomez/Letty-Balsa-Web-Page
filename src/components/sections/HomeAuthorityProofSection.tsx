"use client";

import { ArrowRight, Play } from "lucide-react";
import { useAppShell } from "@/components/AppShellContext";
import {
  BrandButton,
  EditorialHeading,
  SectionDivider,
  SignatureMark,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { Reveal } from "./Reveal";

export function HomeAuthorityProofSection() {
  const { openVideo } = useAppShell();
  const { authorityProof } = landingContent.homeSummary;
  const featuredTestimonials = landingContent.testimonials.items.filter((item) =>
    authorityProof.testimonialIds.includes(item.videoKey)
  );

  return (
    <section className="bg-brand-ivory text-brand-navy py-14 sm:py-18 border-b border-brand-sand">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={authorityProof.eyebrow}
          rightLabel={authorityProof.experienceYears.toUpperCase()}
          theme="light"
          className="mb-10"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-6 flex flex-col justify-between">
            <Reveal>
              <EditorialHeading
                theme="light"
                eyebrow={authorityProof.roleTitle}
                prefix={authorityProof.headline.prefix}
                accent={authorityProof.headline.accent}
                suffix={authorityProof.headline.suffix}
              />

              <p className="mt-5 font-sans text-sm sm:text-base leading-relaxed text-brand-navy/85">
                {authorityProof.summary}
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-between gap-6 pt-6 border-t border-brand-sand">
                <BrandButton
                  variant="outline-navy"
                  size="md"
                  href={authorityProof.ctaHref}
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                >
                  {authorityProof.ctaLabel}
                </BrandButton>

                <SignatureMark
                  theme="dark"
                  size="sm"
                  showSubtitle={false}
                  align="left"
                />
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.08}>
              <p className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-brand-gold mb-4">
                {authorityProof.testimonialsEyebrow}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
                {featuredTestimonials.map((item, idx) => (
                  <article
                    key={item.id}
                    className="bg-brand-cream border border-brand-sand border-l-2 border-l-brand-gold p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div>
                      <div className="flex items-baseline justify-between gap-4">
                        <div>
                          <h3 className="font-sans text-base sm:text-lg font-bold text-brand-navy">
                            {item.name}
                          </h3>
                          <p className="font-sans text-[11px] uppercase tracking-[0.16em] text-brand-gold">
                            {item.role}
                          </p>
                        </div>
                        <span className="font-serif text-2xl text-brand-gold/80">
                          0{idx + 1}
                        </span>
                      </div>

                      {item.hasVerifiedQuote && item.quote ? (
                        <blockquote className="mt-3 font-serif italic text-base sm:text-lg text-brand-navy/90 leading-snug line-clamp-3">
                          &ldquo;{item.quote}&rdquo;
                        </blockquote>
                      ) : (
                        <p className="mt-3 font-sans text-xs sm:text-sm text-brand-navy/80 leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>

                    <div className="pt-3 border-t border-brand-sand">
                      <BrandButton
                        variant="outline-navy"
                        size="sm"
                        icon={<Play className="w-3.5 h-3.5" aria-hidden="true" />}
                        iconPosition="left"
                        onClick={() => openVideo(item.videoKey)}
                      >
                        Ver testimonio
                      </BrandButton>
                    </div>
                  </article>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

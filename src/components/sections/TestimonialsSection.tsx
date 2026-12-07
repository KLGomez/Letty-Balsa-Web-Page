"use client";

import { Play, ShieldCheck } from "lucide-react";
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

export function TestimonialsSection() {
  const { openVideo } = useAppShell();
  const { testimonials } = landingContent;

  return (
    <section
      id={testimonials.id}
      className="scroll-mt-24 bg-brand-navy-elevated text-brand-white py-20 sm:py-28 border-b border-brand-gold/25"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={testimonials.eyebrow}
          rightLabel={siteConfig.brandName.toUpperCase()}
          theme="dark"
          className="mb-12 sm:mb-16"
        />

        <Reveal>
          <EditorialHeading
            theme="dark"
            prefix={testimonials.headline.prefix}
            accent={testimonials.headline.accent}
            suffix={testimonials.headline.suffix}
            subtitle={testimonials.subheadline}
          />
        </Reveal>

        <div className="mt-12 sm:mt-14 grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {testimonials.items.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08}>
              <ArchitecturalFrame
                theme="dark"
                elevated={false}
                cornerSize="md"
                padding="lg"
                className="h-full bg-brand-navy flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 border-b border-brand-gold/20">
                    <div>
                      <h3 className="font-sans text-xl font-bold text-brand-white">
                        {item.name}
                      </h3>
                      <p className="mt-1 font-sans text-xs uppercase tracking-[0.18em] text-brand-gold">
                        {item.role}
                      </p>
                    </div>
                    <span className="font-serif text-3xl text-brand-gold/80">
                      0{idx + 1}
                    </span>
                  </div>

                  {item.hasVerifiedQuote && item.quote && (
                    <blockquote className="mt-6 border-l-2 border-brand-gold pl-5 font-serif italic text-xl sm:text-2xl text-brand-ivory leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </blockquote>
                  )}

                  <p className="mt-5 font-sans text-sm font-light leading-relaxed text-brand-ivory/80">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-brand-gold/20">
                  <BrandButton
                    variant="outline-gold"
                    size="sm"
                    icon={<Play className="w-3.5 h-3.5" aria-hidden="true" />}
                    iconPosition="left"
                    onClick={() => openVideo(item.videoKey)}
                  >
                    {item.name} · {item.role}
                  </BrandButton>
                </div>
              </ArchitecturalFrame>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.14}>
          <div className="mt-10 border border-brand-gold/30 bg-brand-navy/80 p-6 sm:p-7 flex items-start gap-4">
            <ShieldCheck
              className="w-5 h-5 text-brand-gold shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <p className="font-sans text-xs sm:text-sm font-light leading-relaxed text-brand-ivory/85">
              {testimonials.confidentialityNote}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

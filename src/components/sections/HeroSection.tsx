"use client";

import { ArrowRight, Play } from "lucide-react";
import Image from "next/image";
import { useAppShell } from "@/components/AppShellContext";
import {
  ArchitecturalFrame,
  BrandButton,
  EditorialHeading,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function HeroSection() {
  const { openAdmission, openVideo } = useAppShell();
  const { hero } = landingContent;

  return (
    <section
      id={hero.id}
      className="relative bg-brand-navy text-brand-white pt-24 pb-12 sm:pt-28 sm:pb-14 lg:pt-28 lg:pb-16 border-b border-brand-gold/20"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <ArchitecturalFrame
          theme="dark"
          elevated={false}
          cornerSize="lg"
          padding="md"
          className="border-brand-gold/20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            <div className="lg:col-span-7 flex flex-col">
              <Reveal>
                <EditorialHeading
                  as="h1"
                  theme="dark"
                  eyebrow={hero.eyebrow}
                  prefix={hero.headline.prefix}
                  accent={hero.headline.accent}
                  suffix={hero.headline.suffix}
                  subtitle={hero.subheadline}
                />
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-7 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5">
                  <BrandButton
                    variant="primary"
                    size="lg"
                    icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                    onClick={() => openAdmission()}
                  >
                    {hero.primaryCta}
                  </BrandButton>

                  <BrandButton
                    variant="outline-gold"
                    size="lg"
                    icon={<Play className="w-3.5 h-3.5" aria-hidden="true" />}
                    iconPosition="left"
                    onClick={() => openVideo("vsl")}
                  >
                    {hero.secondaryCta}
                  </BrandButton>
                </div>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-8 pt-5 border-t border-brand-gold/25">
                  <p className="font-serif italic text-lg sm:text-xl text-brand-gold">
                    {hero.anchorLine}
                  </p>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1}>
                <figure className="flex flex-col">
                  <div className="relative aspect-[6/7] w-full max-w-[360px] lg:max-w-[390px] mx-auto overflow-hidden border border-brand-gold/50 bg-brand-navy-elevated">
                    <Image
                      src={siteConfig.media.lettyHeroPortrait}
                      alt={`${siteConfig.founderName} · ${siteConfig.roleTitle}`}
                      fill
                      priority
                      sizes="(max-width: 1024px) 90vw, 390px"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="mt-3 max-w-[360px] lg:max-w-[390px] mx-auto w-full flex items-center justify-between gap-4 border-t border-brand-gold/30 pt-2.5">
                    <span className="font-sans text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-brand-ivory/85">
                      {siteConfig.founderName} · {siteConfig.roleTitle}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            </div>
          </div>
        </ArchitecturalFrame>
      </div>
    </section>
  );
}

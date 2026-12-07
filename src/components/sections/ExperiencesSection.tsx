"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useAppShell } from "@/components/AppShellContext";
import { BrandButton, EditorialHeading, SectionDivider } from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function ExperiencesSection() {
  const { openAdmission } = useAppShell();
  const { experiences } = landingContent;

  return (
    <section
      id={experiences.id}
      className="scroll-mt-24 bg-brand-ivory text-brand-navy py-20 sm:py-28 border-b border-brand-sand"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <SectionDivider
          label={experiences.eyebrow}
          rightLabel={experiences.investment}
          theme="light"
          className="mb-12 sm:mb-16"
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <div className="lg:col-span-6">
            <Reveal>
              <div className="inline-flex items-center border border-brand-gold bg-brand-cream px-3.5 py-1.5 mb-6">
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-navy">
                  {experiences.accessModel}
                </span>
              </div>

              <EditorialHeading
                theme="light"
                prefix={experiences.headline.prefix}
                accent={experiences.headline.accent}
                suffix={experiences.headline.suffix}
                subtitle={experiences.subheadline}
              />

              <p className="mt-6 font-sans text-base leading-relaxed text-brand-navy/85">
                {experiences.description}
              </p>

              <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-b border-brand-sand py-5">
                <div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-taupe">
                    Inversión por encuentro
                  </span>
                  <p className="mt-1 font-serif text-3xl text-brand-navy leading-none">
                    {experiences.investment}
                  </p>
                </div>

                <div>
                  <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.2em] text-brand-taupe">
                    {siteConfig.brandName}
                  </span>
                  <p className="mt-1 font-sans text-xs sm:text-sm text-brand-navy/85 leading-relaxed">
                    {experiences.groupParameters}
                  </p>
                </div>
              </div>

              <div className="mt-8">
                <BrandButton
                  variant="outline-navy"
                  size="lg"
                  icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                  onClick={() => openAdmission("cmp-experiences")}
                >
                  {experiences.ctaLabel}
                </BrandButton>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-6">
            <Reveal delay={0.1}>
              <figure className="flex flex-col">
                <div className="relative aspect-video w-full overflow-hidden border border-brand-gold/60 bg-brand-cream">
                  <Image
                    src={siteConfig.media.riversidePhoto}
                    alt={experiences.formats[0]?.name ?? siteConfig.brandName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 flex items-center justify-between gap-4 border-t border-brand-sand pt-3">
                  <span className="font-sans text-[11px] font-medium uppercase tracking-[0.18em] text-brand-navy">
                    {experiences.formats[0]?.name}
                  </span>
                  <span className="font-sans text-[11px] uppercase tracking-[0.16em] text-brand-taupe">
                    {experiences.formats[0]?.setting}
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* Formatos oficiales */}
        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {experiences.formats.map((format, idx) => (
            <Reveal key={format.name} delay={idx * 0.04}>
              <article className="h-full bg-brand-cream border border-brand-sand p-6 flex flex-col justify-between">
                <div>
                  <span className="font-serif text-2xl text-brand-gold leading-none">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-sans text-base font-bold text-brand-navy">
                    {format.name}
                  </h3>
                  <p className="mt-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-brand-gold">
                    {format.moment}
                  </p>
                  <p className="mt-3 font-sans text-xs sm:text-sm leading-relaxed text-brand-navy/80">
                    {format.summary}
                  </p>
                </div>

                <p className="mt-4 pt-3 border-t border-brand-sand font-sans text-[11px] text-brand-taupe leading-relaxed">
                  {format.setting}
                </p>
              </article>
            </Reveal>
          ))}

          {/* Host Your Own */}
          <Reveal delay={experiences.formats.length * 0.04}>
            <article className="h-full bg-brand-navy text-brand-white border border-brand-gold p-6 flex flex-col justify-between">
              <div>
                <span className="font-sans text-[10px] font-semibold uppercase tracking-[0.22em] text-brand-gold">
                  {experiences.hostYourOwn.badge}
                </span>
                <h3 className="mt-3 font-serif italic text-2xl text-brand-gold">
                  {experiences.hostYourOwn.title}
                </h3>
                <p className="mt-3 font-sans text-xs sm:text-sm font-light leading-relaxed text-brand-ivory/85">
                  {experiences.hostYourOwn.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-brand-gold/25">
                <BrandButton
                  variant="outline-gold"
                  size="sm"
                  fullWidth
                  onClick={() => openAdmission("cmp-experiences")}
                >
                  {experiences.ctaLabel}
                </BrandButton>
              </div>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { useAppShell } from "@/components/AppShellContext";
import {
  ArchitecturalFrame,
  BrandButton,
  EditorialHeading,
} from "@/components/ui";
import { landingContent } from "@/data/landingContent";
import { getWhatsAppUrl } from "@/data/siteConfig";
import { Reveal } from "./Reveal";

export function FinalCtaBand() {
  const { openAdmission } = useAppShell();
  const { finalCta } = landingContent;
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section
      id={finalCta.id}
      className="scroll-mt-24 bg-brand-navy text-brand-white py-16 sm:py-22 border-b border-brand-gold/25"
    >
      <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-12">
        <Reveal>
          <ArchitecturalFrame
            theme="dark"
            elevated
            cornerSize="lg"
            padding="lg"
            className="text-center"
          >
            <EditorialHeading
              align="center"
              theme="dark"
              eyebrow={finalCta.eyebrow}
              prefix={finalCta.headline.prefix}
              accent={finalCta.headline.accent}
              suffix={finalCta.headline.suffix}
            />

            <p className="mt-5 mx-auto max-w-2xl font-sans text-sm sm:text-base font-light leading-relaxed text-brand-ivory/85">
              {finalCta.body}
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <BrandButton
                variant="primary"
                size="lg"
                icon={<ArrowRight className="w-4 h-4" aria-hidden="true" />}
                onClick={() => openAdmission()}
              >
                {finalCta.primaryCta}
              </BrandButton>

              <BrandButton
                variant="outline-gold"
                size="lg"
                href={whatsappUrl}
                target="_blank"
                icon={
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                }
                iconPosition="left"
              >
                {finalCta.secondaryCta}
              </BrandButton>
            </div>

            <div className="mt-8 pt-5 border-t border-brand-gold/25">
              <p className="font-serif italic text-base sm:text-lg text-brand-gold">
                {finalCta.leadMagnetNote}
              </p>
            </div>
          </ArchitecturalFrame>
        </Reveal>
      </div>
    </section>
  );
}

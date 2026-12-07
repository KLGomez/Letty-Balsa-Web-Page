import type { Metadata } from "next";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { ResultsAndAboutSection } from "@/components/sections/ResultsAndAboutSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata(
  siteConfig.routeSeo.sobreLetty
);

export default function SobreLettyPage() {
  const header = landingContent.pageHeaders.sobreLetty;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        headline={header.headline}
        subtitle={header.subtitle}
      />
      <ResultsAndAboutSection />
      <TestimonialsSection />
      <FinalCtaBand />
    </>
  );
}

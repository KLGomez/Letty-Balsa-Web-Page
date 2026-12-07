import type { Metadata } from "next";
import { ExperiencesSection } from "@/components/sections/ExperiencesSection";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata(
  siteConfig.routeSeo.experiencias
);

export default function ExperienciasPage() {
  const header = landingContent.pageHeaders.experiencias;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        headline={header.headline}
        subtitle={header.subtitle}
      />
      <ExperiencesSection />
      <FinalCtaBand />
    </>
  );
}

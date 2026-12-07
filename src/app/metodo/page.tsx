import type { Metadata } from "next";
import { AudienceFilterSection } from "@/components/sections/AudienceFilterSection";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { PageHeader } from "@/components/sections/PageHeader";
import { VoiceMethodSection } from "@/components/sections/VoiceMethodSection";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata(siteConfig.routeSeo.metodo);

export default function MetodoPage() {
  const header = landingContent.pageHeaders.metodo;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        headline={header.headline}
        subtitle={header.subtitle}
      />
      <VoiceMethodSection />
      <AudienceFilterSection />
      <FinalCtaBand />
    </>
  );
}

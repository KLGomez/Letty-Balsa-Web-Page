import type { Metadata } from "next";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import {
  PageHeader,
  type PageHeaderAnchor,
} from "@/components/sections/PageHeader";
import { ProgramsSection } from "@/components/sections/ProgramsSection";
import { TermsAndFaqSection } from "@/components/sections/TermsAndFaqSection";
import { landingContent } from "@/data/landingContent";
import { siteConfig } from "@/data/siteConfig";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata(
  siteConfig.routeSeo.programas
);

const PROGRAM_ANCHORS: readonly PageHeaderAnchor[] = [
  { label: "Elite VOICE", href: "#elite-voice" },
  { label: "Paquetes 1:1", href: "#paquetes-1-a-1" },
  { label: "Emergency Sessions", href: "#emergency-sessions" },
  { label: "Executive Strategy", href: "#executive-strategy-division" },
  { label: "Voice Foundations", href: "#voice-foundations" },
  { label: "Fluency Kits", href: "#fluency-kits" },
  { label: "Condiciones & FAQ", href: "#condiciones" },
];

export default function ProgramasPage() {
  const header = landingContent.pageHeaders.programas;

  return (
    <>
      <PageHeader
        eyebrow={header.eyebrow}
        headline={header.headline}
        subtitle={header.subtitle}
        anchors={PROGRAM_ANCHORS}
      />
      <ProgramsSection />
      <TermsAndFaqSection />
      <FinalCtaBand />
    </>
  );
}

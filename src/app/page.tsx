import type { Metadata } from "next";
import { FinalCtaBand } from "@/components/sections/FinalCtaBand";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeAuthorityProofSection } from "@/components/sections/HomeAuthorityProofSection";
import { HomeMethodTeaserSection } from "@/components/sections/HomeMethodTeaserSection";
import { HomePainCostSection } from "@/components/sections/HomePainCostSection";
import { HomeProgramsSummarySection } from "@/components/sections/HomeProgramsSummarySection";
import { siteConfig } from "@/data/siteConfig";
import { buildRouteMetadata } from "@/lib/seo";

export const metadata: Metadata = buildRouteMetadata(siteConfig.routeSeo.home);

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HomePainCostSection />
      <HomeMethodTeaserSection />
      <HomeProgramsSummarySection />
      <HomeAuthorityProofSection />
      <FinalCtaBand />
    </>
  );
}

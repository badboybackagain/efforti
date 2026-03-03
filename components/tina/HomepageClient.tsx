"use client";

import { useTina } from "tinacms/dist/react";
import AboutSection from "@/sections/homepage/AboutSection";
import FeatureSection from "@/sections/homepage/FeatureSection";
import HeroSection from "@/sections/homepage/HeroSection";
import IntegrationSection from "@/sections/homepage/IntegrationSection";
import PillarsSection from "@/sections/homepage/PillarsSection";
import PricingSection from "@/sections/homepage/PricingSection";
import ServicesSection from "@/sections/homepage/ServicesSection";
import HowEffortiDifferent from "@/sections/homepage/HowEffortiDifferent";
import ResourceHub from "@/sections/homepage/ResourcesHub";
import DownloadPlayBookCTA2 from "@/sections/homepage/DownloadPlayBookCTA2";
import FeatureSection2 from "@/sections/homepage/FeatureSection2";

type HomepageClientProps = {
  data: Record<string, any>;
  query: string;
  variables: Record<string, any>;
};

export default function HomepageClient({
  data,
  query,
  variables,
}: HomepageClientProps) {
  const tina = useTina({ data, query, variables });
  const homepage = (tina.data as { homepage: any }).homepage;
  const {
    hero,
    featureHighlights,
    pillars,
    howDifferent,
    services,
    about,
    integrations,
    pricing,
    resourceHub,
    playbookCta,
  } = homepage;

  return (
    <main className="space-y-10">
      <HeroSection content={hero} />
      <FeatureSection2 />
      <FeatureSection content={featureHighlights} />
      <PillarsSection content={pillars} />
      <HowEffortiDifferent content={howDifferent} />
      <ServicesSection content={services} />
      <AboutSection content={about} />
      <IntegrationSection content={integrations} />
      <PricingSection content={pricing} />
      <ResourceHub content={resourceHub} />
      <div className="my-32">
        <DownloadPlayBookCTA2 content={playbookCta} />
      </div>
    </main>
  );
}

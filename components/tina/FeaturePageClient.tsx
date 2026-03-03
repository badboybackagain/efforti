"use client";

import { useTina } from "tinacms/dist/react";
import DashboardSection from "@/components/DashboardSection";
import FeaturesSection from "@/components/FeaturesSection";
import HeroSectionltr from "@/components/HeroSectionltr";
import ProcessSection from "@/components/ProcessSection";
import CtaSection from "@/sections/features/ai-dashboard/CtaSection";
import UseCasesSection2 from "@/sections/features/ai-dashboard/UseCaseSection2";

type FeaturePageClientProps = {
  data: Record<string, any>;
  query: string;
  variables: Record<string, any>;
  collectionKey:
    | "aiDashboard"
    | "accessControl"
    | "aiConversationHub"
    | "aiLeadershipLayer"
    | "aiWorkengine"
    | "knowledgehub";
};

export default function FeaturePageClient({
  data,
  query,
  variables,
  collectionKey,
}: FeaturePageClientProps) {
  const tina = useTina({ data, query, variables });
  const pageData = (tina.data as Record<string, any>)[collectionKey];
  const { hero, features, process, useCases, dashboard } = pageData;

  const hubIcons = [
    {
      delay: 0.3,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/clock-up-arrow.svg"
          alt="meeting"
        />
      ),
      position: "top-0 left-0 -translate-x-4 -translate-y-4",
    },
    {
      delay: 0.4,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/snail.svg"
          alt="meeting"
        />
      ),
      position: "top-0 right-0 translate-x-14 -translate-y-14",
    },
    {
      delay: 0.5,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/shipping-fast.svg"
          alt="meeting"
        />
      ),
      position: "bottom-0 left-0 -translate-x-4 -translate-y-6",
    },
    {
      delay: 0.5,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/department.svg"
          alt="meeting"
        />
      ),
      position: "bottom-0 right-0 translate-x-15 -translate-y-16",
    },
  ];

  return (
    <>
      <HeroSectionltr
        pillText={hero.pillText}
        heading={hero.heading}
        gradientHeading={hero.gradientHeading}
        description={hero.description}
        ctaText={hero.ctaText}
        ctaRoute={hero.ctaRoute}
        rightImage={hero.rightImage}
      />
      <FeaturesSection featureList={features.items} />
      <ProcessSection
        heading={process.heading}
        gradientHeading={process.gradientHeading}
        description={process.description}
        steps={process.steps}
      />
      <UseCasesSection2
        peopleList={useCases.people}
        heading={useCases.heading}
        gradientHeading={useCases.gradientHeading}
        description={useCases.description}
      />
      <DashboardSection
        heading={dashboard.heading}
        gradientHeading={dashboard.gradientHeading}
        description={dashboard.description}
        statPointers={dashboard.statPointers}
        hubIcons={hubIcons}
      />
      <CtaSection />
    </>
  );
}

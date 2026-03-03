"use client";

import { useTina } from "tinacms/dist/react";
import HeroSectionSubmodules from "@/components/HeroSectionSubmodules";
import OutcomesSection from "@/sections/features/ai-dashboard/daily-pulse/OutcomesSection";
import SolutionSection from "@/sections/features/ai-dashboard/daily-pulse/SolutionSection";
import SolutionSectionSecond from "@/sections/features/ai-dashboard/daily-pulse/SolutionSectionSecond";
import DownloadPlayBookCTA2 from "@/sections/homepage/DownloadPlayBookCTA2";
import ProblemSection from "@/components/ProblemSection";
import WhoExperiencesThis from "@/components/WhoExperiencesThis";

type SubmodulePageClientProps = {
  data: Record<string, any>;
  query: string;
  variables: Record<string, any>;
  howWorksFirst?: boolean;
  outcomesTitle?: string;
};

export default function SubmodulePageClient({
  data,
  query,
  variables,
  howWorksFirst = false,
  outcomesTitle,
}: SubmodulePageClientProps) {
  const tina = useTina({ data, query, variables });
  const values = (tina.data as any)?.document || {};
  const {
    heroSection,
    problemSection,
    whoExperiences,
    solutions,
    howWorks,
    outcomesPointers,
    statPointers,
  } = values;

  return (
    <>
      <HeroSectionSubmodules heroSectionData={heroSection} />
      <ProblemSection problemSection={problemSection} />
      <WhoExperiencesThis whoExperiences={whoExperiences} />
      {howWorksFirst ? (
        <>
          <SolutionSectionSecond howWorks={howWorks} />
          <SolutionSection solutions={solutions} />
        </>
      ) : (
        <>
          <SolutionSection solutions={solutions} />
          <SolutionSectionSecond howWorks={howWorks} />
        </>
      )}
      <OutcomesSection
        outcomesPointers={outcomesPointers}
        statPointers={statPointers}
        outcomesTitle={outcomesTitle}
      />
      <div className="mt-10 mb-10">
        <DownloadPlayBookCTA2 />
      </div>
    </>
  );
}

import type { Metadata } from "next";
import CtaSection from "@/sections/features/ai-dashboard/CtaSection";
import PillarsSection from "@/sections/homepage/PillarsSection";
import HeroSection from "@/sections/why-efforti/Hero-Section";
import LeaderShipProblem from "@/sections/why-efforti/Leadership-Problem";
import UseCasesSection2 from "@/sections/features/ai-dashboard/UseCaseSection2";
import ComparisonSection from "@/sections/why-efforti/ComparisonSection";

export const metadata: Metadata = {
  title: "Why Efforti: The Predictive AI Leadership Assistant",
  description:
    "Go beyond task tracking. Discover why leaders choose Efforti for predictive clarity, unified visibility, and automated orchestration.",
  openGraph: {
    title: "Why Efforti: The Predictive AI Leadership Assistant",
    description:
      "Go beyond task tracking. Discover why leaders choose Efforti for predictive clarity, unified visibility, and automated orchestration.",
    type: "website",
    url: "https://www.efforti.com/why-efforti",
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Efforti: The Predictive AI Leadership Assistant",
    description:
      "Go beyond task tracking. Discover why leaders choose Efforti for predictive clarity, unified visibility, and automated orchestration.",
  },
};

const peopleList = [
  {
    image: "/images/peoplevector/ceo.png",
    name: "Alexandra Pierce",
    position: "CEO / Founder",
    desc: "Clarity into execution reality, alignment, and emerging risks.",
  },
  {
    image: "/images/peoplevector/manager.png",
    name: "Jordan Rivera",
    position: "Leaders / CXOs",
    desc: "Cross-team visibility and early signals to drive smarter decisions.",
  },
  {
    image: "/images/peoplevector/female.png",
    name: "Taylor Chen",
    position: "Managers",
    desc: "Dramatically fewer follow-ups, less reporting, more productive time.",
  },
  {
    image: "/images/peoplevector/manager.png",
    name: "Mike Chen",
    position: "Teams",
    desc: "Clear expectations, fewer interruptions, smoother execution flow.",
  },
];

export default function Home() {
  return (
    <>
      <HeroSection />
      <LeaderShipProblem />
      <PillarsSection />
      <UseCasesSection2
        peopleList={peopleList}
        heading="Designed for Modern"
        gradientHeading=" Leadership Workflows"
        description=" Every leadership layer gains the visibility needed for predictable execution."
      />
      <ComparisonSection />
      <CtaSection />
    </>
  );
}

import HeroSectionltr from "@/components/HeroSectionltr";
import ProcessSection from "@/components/ProcessSection";
import DownloadPlayBookCTA2 from "@/sections/homepage/DownloadPlayBookCTA2";
import SolutionsOverview from "@/sections/solutions/SolutionsOverview";

const stepList = [
  {
    title: "Predict",
    description: "Predictive Execution Intelligence",
    icon: "/svg/steps/predict.svg",
  },
  {
    title: "Visualize",
    description: "Unified Visibility Across Workflows",
    icon: "/svg/steps/visualize.svg",
  },
  {
    title: "Interpret",
    description: "Leadership-Level Orchestration",
    icon: "/svg/steps/interpret.svg",
  },
  {
    title: "Recommend",
    description: "Automated Operations & Follow-Ups",
    icon: "/svg/steps/recommend.svg",
  },
];

const playbookCta = {
  heading: "See How Efforti Transforms Execution Across Your Organization",
  cta: {
    label: "Book Demo",
    href: "/contact/book-demo",
  },
  images: [
    { src: "/images/sb/playbook/4.jpg", alt: "" },
    { src: "/images/sb/playbook/5.jpg", alt: "" },
    { src: "/images/sb/playbook/6.jpg", alt: "" },
  ],
};
export default function Home() {
  return (
    <>
      <HeroSectionltr
        pillText={"Efforti Solutions"}
        heading="AI-powered clarity and orchestration for every industry, team, and"
        gradientHeading="company type."
        description={
          "Efforti adapts to the way your organization works — giving leaders the visibility, alignment, and execution intelligence needed to run high-velocity teams without micromanagement or chaos."
        }
        ctaText={"Explore Solutions"}
        ctaRoute={"#"}
        rightImage={"/images/features/features-hero/aidashboard.jpg"}
      />

      <SolutionsOverview />
      <ProcessSection
        heading="Why Efforti Works Across"
        gradientHeading="Every Context"
        description="Built to support ambitious founders, agile teams, and visionary
                    entrepreneurs. We turn ideas into strategic, user-first digital
                    products."
        steps={stepList}
      />
      <div className="my-34">
        <DownloadPlayBookCTA2 content={playbookCta} />
      </div>
    </>
  );
}

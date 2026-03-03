import HeroSectionltr from "@/components/HeroSectionltr";
import ProblemSection from "@/components/ProblemSection";
import BookDemo from "@/sections/contact/book-demo/BookDemo";
import PillarsSection from "@/sections/homepage/PillarsSection";
import ConversionDemoForm from "@/sections/team-efficiency/ConversionDemoForm";

export default function Home() {
  const problemSection = {
    heading: "Your Team Is Working. But Are They Working On The",
    gradientHeading: " Right Things?",
    problemPointers: [
      "You rely on manual updates and gut feeling",
      "Productivity issues show up too late",
      "Managers lack visibility into real effort distribution",
      "High performers get overloaded, others stay underutilized",
    ],
    ctaText: "Get Visibility Now",
    ctaRoute: "#ctaform",
  };
  const pillars = {
    heading: "One Dashboard. Total ",
    headingEmphasis: "Execution Clarity.",
    cta: {
      label: "See Efforti In Action",
      href: "#ctaform",
    },
    items: [
      {
        title: "Effort Tracking Intelligence",
        description: "See where time and focus are actually going.",
        image: "/images/pillars/Visibility.svg",
        tone: "light",
      },
      {
        title: " Team Performance Signals",
        description: "Spot inefficiencies and bottlenecks early.",
        image: "/images/pillars/Reallocation.svg",
        tone: "light",
      },
      {
        title: "Smart Work Allocation",
        description: "Reassign effort based on real data, not assumptions.",
        image: "/images/pillars/Automation.svg",
        tone: "dark",
      },
      {
        title: "Actionable Insights Provided",
        description: "Turn activity into leadership decisions.",
        image: "/images/pillars/Orchestration.svg",
        tone: "light",
      },
    ],
  };
  return (
    <>
      {" "}
      <ConversionDemoForm />
      <ProblemSection problemSection={problemSection} />
      <div className="my-10 md:my-20">
        <PillarsSection content={pillars} />
      </div>
    </>
  );
}

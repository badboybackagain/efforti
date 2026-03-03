import ProblemSection from "@/components/ProblemSection";
import FeatureSection from "@/sections/homepage/FeatureSection";
import HowEffortiDifferent from "@/sections/homepage/HowEffortiDifferent";
import ConversionDemoForm from "@/sections/team-efficiency/ConversionDemoForm";

export default function Home() {
  const content = {
    leftTitle: "See Where Your Team’s ",
    leftTitleEmphasis: "Effort Really Goes",
    leftDescription:
      "Efforti helps leaders understand how effort is distributed so productivity improves without guesswork.",

    leftIntro: "With Efforti, you can:",
    leftPointers: [
      { text: "Identify productivity leaks" },
      { text: "Balance workloads early" },
      { text: "Improve output without micromanagement" },
    ],
    leftImage: "/images/contact/4.png",
  };

  const problemSection = {
    badge: "Problem",
    heading: "Teams stay busy, but productivity still ",
    gradientHeading: "drops because",
    problemPointers: [
      "Managers lack visibility into real effort distribution",
      "High performers get overloaded while others are underutilized",
      "Issues surface only after deadlines slip",
      "Status updates don’t reflect actual work effort",
      "Decisions are made on assumptions, not data",
    ],
    ctaText: "Fix Productivity Blind Spots",
    ctaRoute: "#ctaform",
  };
  const differentContent = {
    badge: "Solution",
    heading: "Efforti turns daily work into ",
    headingEmphasis: "productivity clarity.",
    image: "/images/how-efforti-different-3.png",
    cta: {
      label: "See Productivity Insights",
      href: "#ctaform",
    },
    items: [
      "Shows how effort is spread across tasks and teams",
      "Highlights inefficiencies and workload imbalance early",
      "Helps leaders reallocate effort proactively",
      "Improves delivery timelines without increasing pressure",
      "Enables data-driven productivity decisions",
    ],
  };

  const trustContent = {
    badge: "Trust / PROOF",
    heading: "Effort visibility drives better",
    headingEmphasis: "Outcomes",
    cta: {
      label: "Book Your Demo",
      href: "#ctaform",
    },
    items: [],
    stats: [
      {
        text: "Leaders manage teams more efficiently with effort insights",
        value: 80,
        suffix: "%",
      },
      {
        text: "Faster identification of productivity gaps",
        value: 30,
        suffix: "%",
      },
      { text: "Faster Delivery Cycles", value: 40, suffix: "+" },
      { text: "Stronger Alignment", value: 20, suffix: "+" },
    ],
  };
  return (
    <>
      <ConversionDemoForm content={content} />
      <ProblemSection problemSection={problemSection} />
      <HowEffortiDifferent content={differentContent} />
      <FeatureSection content={trustContent} />
    </>
  );
}

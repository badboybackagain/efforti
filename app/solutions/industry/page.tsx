import HeroSectionltr from "@/components/HeroSectionltr";
import ProblemAndSolution from "@/components/ProblemAndSolution";
import SpecificSolutionSection from "@/components/SpecificSolutionSection";
import DownloadPlayBookCTA2 from "@/sections/homepage/DownloadPlayBookCTA2";
import DashboardSection from "@/sections/solutions/industry/DashboardSection";

export default function Home() {
  const statPointers = [
    {
      delay: 0.3,
      text: "Reduction in manager time spent chasing updates",
      value: 30,
    },
    {
      delay: 0.3,
      text: "Fewer delays across multi-team initiatives",
      value: 25,
    },
    {
      delay: 0.3,
      text: "Faster execution cycles",
      value: 40,
    },
    {
      delay: 0.3,
      text: "Improvement in cross-team alignment",
      value: 20,
    },
  ];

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

  const listItems = [
    {
      title: "IT Services",
      image: "/images/solutions/cards/industry-it-services.svg",
      href: "/solutions/industry/it",
    },
    {
      title: "Consulting Firms",
      image: "/images/solutions/cards/industry-consulting-firms.svg",
      href: "/solutions/industry/consulting",
    },
    {
      title: "Finance & FinTech",
      image: "/images/solutions/cards/industry-finance-fintech.svg",
      href: "/solutions/industry/finance-fintech",
    },
    {
      title: "Ecommerce & Retail",
      image: "/images/solutions/cards/industry-ecommerce-retail.svg",
      href: "/solutions/industry/ecommerce",
    },
    {
      title: "Agencies & Creative Teams",
      image: "/images/solutions/cards/industry-agencies-creative.svg",
      href: "/solutions/industry/agencies",
    },
    {
      title: "SaaS Startups",
      image: "/images/solutions/cards/industry-startups-hv.svg",
      href: "/solutions/industry/saas-startups",
    },
  ];

  const playbookCta = {
    heading: "Find the Solution Designed for Your Industry",
    description:
      "Efforti scales across sectors — from fast-growing startups to enterprise delivery environments.",
    cta: {
      label: "Browse All Industries",
      href: "/solutions",
    },
    images: [
      { src: "/images/sb/playbook/4.jpg", alt: "" },
      { src: "/images/sb/playbook/5.jpg", alt: "" },
      { src: "/images/sb/playbook/6.jpg", alt: "" },
    ],
  };

  return (
    <>
      <HeroSectionltr
        pillText={"Industry"}
        heading="Effort Intelligence tailored to the execution realities of"
        gradientHeading="every sector."
        description={
          "Efforti adapts to how your industry operates — giving leaders clarity, alignment, and predictive execution across fast-moving, high-stakes environments."
        }
        ctaText={"Explore Industries"}
        ctaRoute={"#"}
        rightImage={"/images/features/features-hero/aidashboard.jpg"}
      />
      <SpecificSolutionSection
        listItems={listItems}
        heading={" Explore Industry-Specific"}
        gradientHeading={" Solutions"}
      />
      <ProblemAndSolution />
      <DashboardSection
        heading="Proven Impact Across"
        gradientHeading="Industries"
        description="Efforti delivers measurable improvements in execution velocity, alignment, and leadership clarity."
        statPointers={statPointers}
        hubIcons={hubIcons}
      />
      <div className="mb-34">
        <DownloadPlayBookCTA2 content={playbookCta} />
      </div>
    </>
  );
}

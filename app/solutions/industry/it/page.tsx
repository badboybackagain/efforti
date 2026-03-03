import DashboardSection from "@/components/DashboardSection";
import HeroSectionltr from "@/components/HeroSectionltr";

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
  return (
    <>
      <HeroSectionltr
        pillText={"Efforti for IT Services"}
        heading="Predictive clarity and alignment for engineering, delivery, and"
        gradientHeading="cross-functional IT teams."
        description={
          "Efforti gives IT leaders real-time visibility across projects, sprints, workloads, and blockers — turning scattered effort into predictable, coordinated execution across distributed engineering and delivery teams."
        }
        ctaText={"Book Demo"}
        ctaRoute={"/contact/book-demo"}
        rightImage={"/images/features/features-hero/aidashboard.jpg"}
      />
      <DashboardSection
        heading="Proven Impact Across"
        gradientHeading="Industries"
        description="Efforti delivers measurable improvements in execution velocity, alignment, and leadership clarity."
        statPointers={statPointers}
        hubIcons={hubIcons}
      />
    </>
  );
}

import GradientCtaButton from "@/components/GradientCtaButton";

type PillarsContent = {
  badge?: string;
  heading: string;
  headingEmphasis: string;
  description?: string;
  cta: {
    label: string;
    href: string;
  };
  items: Array<{
    title: string;
    description: string;
    image: string;
    tone?: string;
  }>;
};

const defaultContent: PillarsContent = {
  badge: "The Pillars",
  heading: "The Four Pillars of Effort",
  headingEmphasis: "Intelligence",
  description:
    "Leadership-level clarity powered by AI—built around visibility, smart reallocation, automation, and orchestration that keeps every effort on track.",
  cta: {
    label: "Explore how efforti works",
    href: "/how-efforti-works",
  },
  items: [
    {
      title: "Visibility",
      description:
        "See workloads, blockers, priorities, and timelines in real time.",
      image: "/images/pillars/Visibility.svg",
      tone: "light",
    },
    {
      title: "Reallocation",
      description:
        "Shift effort to the highest-impact areas with AI-driven suggestions.",
      image: "/images/pillars/Reallocation.svg",
      tone: "light",
    },
    {
      title: "Automation",
      description:
        "Let Efforti handle follow-ups, reminders, insights, and summaries automatically.",
      image: "/images/pillars/Automation.svg",
      tone: "dark",
    },
    {
      title: "Orchestration",
      description:
        "Align teams at a leadership level and remove friction from execution.",
      image: "/images/pillars/Orchestration.svg",
      tone: "light",
    },
  ],
};

const PillarsSection = ({
  content = defaultContent,
}: {
  content?: PillarsContent;
}) => {
  return (
    <>
      {/* <!-- =========================
      How It's Work section
      ===========================--> */}
      <section className="py-6">
        <div className="main-container">
          <div className="mb-10 md:mb-11 text-center lg:max-w-[730px] lg:mx-auto">
            {content.badge ? (
              <span
                data-ns-animate
                data-delay="0.1"
                className="badge capitalize mb-4"
                style={{
                  background: "#ffffff",
                  border: "2px solid #343434",
                  fontWeight: "500",
                }}
              >
                {content.badge}
              </span>
            ) : null}
            <h2 data-ns-animate data-delay="0.2" className="mb-3">
              {content.heading}
              <span className="text-gradient-strong">
                {" "}
                {content.headingEmphasis}
              </span>
            </h2>
            {content.description ? (
              <p data-ns-animate data-delay="0.3">
                {content.description}
              </p>
            ) : null}
          </div>

          <div className="grid grid-cols-2 gap-6 sm:flex sm:justify-center sm:items-center sm:gap-8 relative sm:flex-row max-lg:flex-wrap">
            <div
              data-ns-animate
              data-delay="0.4"
              data-direction="left"
              data-offset="80"
              className={`rounded-[20px] max-w-[408px] w-full flex flex-col justify-between p-2 sm:p-11 max-sm:space-y-8 sm:min-h-[350px] ${
                content.items[0]?.tone === "dark"
                  ? "bg-background-3"
                  : "bg-background-4"
              }`}
            >
              <div className="text-center mx-auto">
                <img
                  src={content.items[0]?.image}
                  alt="room animation"
                  className="w-25 h-25 object-contain"
                />
              </div>
              <div className="max-md:space-y-0.5 space-y-1 text-center">
                <h3 className="text-heading-6 md:text-heading-5">
                  {content.items[0]?.title}
                </h3>
                <p className="text-tagline-1 text-secondary/60 mt-2">
                  {content.items[0]?.description}
                </p>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="0.5"
              data-direction="left"
              data-offset="100"
              data-duration="0.6"
              className="bg-background-3 ring-8 ring-white rounded-[80px] py-9 px-4 absolute top-1/2 z-10 -translate-y-1/2 hidden lg:inline-block max-w-[52px] w-full overflow-hidden"
              style={{ left: "22.5%", border: "4px solid white" }}
            >
              <div className="size-6 overflow-hidden icon-right-marquee-container">
                <figure className="size-6 flex items-center justify-center">
                  <img
                    src="/images/icons/new-arrow.svg"
                    alt="new-arrow"
                    className="size-full object-cover"
                  />
                  <img
                    src="/images/icons/new-arrow.svg"
                    alt="new-arrow"
                    className="size-full object-cover"
                  />
                </figure>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="0.7"
              data-direction="left"
              data-offset="70"
              data-duration="0.5"
              className={`rounded-[20px] max-w-[408px] w-full flex flex-col justify-between p-2 sm:p-11 max-sm:space-y-8 sm:min-h-[350px] ${
                content.items[1]?.tone === "dark"
                  ? "bg-background-3"
                  : "bg-background-4"
              }`}
            >
              <div className="text-center mx-auto">
                <img
                  src={content.items[1]?.image}
                  alt="room animation"
                  className="w-25 h-25 object-contain"
                />
              </div>
              <div className="max-md:space-y-0.5 space-y-1 text-center">
                <h3 className="text-heading-6 md:text-heading-5">
                  {content.items[1]?.title}
                </h3>
                <p className="text-tagline-1 text-secondary/60 mt-2">
                  {content.items[1]?.description}
                </p>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="0.8"
              data-direction="left"
              data-offset="100"
              data-duration="0.6"
              className="bg-background-3 z-10 ring-8 ring-white rounded-[80px] py-9 px-4 absolute top-1/2 -translate-y-1/2 hidden lg:inline-block max-w-[52px] w-full overflow-hidden"
              style={{ left: "48%", border: "4px solid white" }}
            >
              <div className="size-6 overflow-hidden icon-right-marquee-container">
                <figure className="size-6 flex items-center justify-center">
                  <img
                    src="/images/icons/new-arrow.svg"
                    alt="new-arrow"
                    className="size-full object-cover"
                  />
                  <img
                    src="/images/icons/new-arrow.svg"
                    alt="new-arrow"
                    className="size-full object-cover"
                  />
                </figure>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="0.9"
              data-direction="left"
              data-offset="80"
              data-duration="0.7"
              className={`rounded-[20px] max-w-[408px] w-full flex flex-col justify-between p-2 sm:p-11 max-sm:space-y-8 sm:min-h-[350px] ${
                content.items[2]?.tone === "dark"
                  ? "bg-background-3"
                  : "bg-background-4"
              }`}
            >
              <div className="text-center mx-auto">
                <img
                  src={content.items[2]?.image}
                  alt="room animation"
                  className="w-25 h-25 object-contain"
                />
              </div>
              <div className="max-md:space-y-0.5 space-y-1 text-center">
                <h3 className="text-heading-6 md:text-heading-5">
                  {content.items[2]?.title}
                </h3>
                <p className="text-tagline-1 text-secondary/60 mt-2">
                  {content.items[2]?.description}
                </p>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="1"
              data-direction="left"
              data-offset="90"
              data-duration="0.6"
              className="bg-background-3 z-10 ring-8 ring-white rounded-[80px] py-9 px-4 absolute top-1/2 -translate-y-1/2 hidden lg:inline-block max-w-[52px] w-full overflow-hidden"
              style={{ left: "73.5%", border: "4px solid white" }}
            >
              <div className="size-6 overflow-hidden icon-right-marquee-container">
                <figure className="size-6 flex items-center justify-center">
                  <img
                    src="/images/icons/new-arrow.svg"
                    alt="new-arrow"
                    className="size-full object-cover"
                  />
                  <img
                    src="/images/icons/new-arrow.svg"
                    alt="new-arrow"
                    className="size-full object-cover"
                  />
                </figure>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="1.1"
              data-direction="left"
              data-offset="90"
              data-duration="0.7"
              className={`rounded-[20px] max-w-[408px] w-full flex flex-col justify-between p-2 sm:p-11 max-sm:space-y-8 sm:min-h-[350px] ${
                content.items[3]?.tone === "dark"
                  ? "bg-background-3"
                  : "bg-background-4"
              }`}
            >
              <div className="text-center mx-auto">
                <img
                  src={content.items[3]?.image}
                  alt="room animation"
                  className="w-25 h-25 object-contain"
                />
              </div>
              <div className="max-md:space-y-0.5 space-y-1 text-center">
                <h3 className="text-heading-6 md:text-heading-5">
                  {content.items[3]?.title}
                </h3>
                <p className="text-tagline-1 text-secondary/60 mt-2">
                  {content.items[3]?.description}
                </p>
              </div>
            </div>
          </div>
          <div data-ns-animate data-delay="0.5" className="text-center mt-14">
            <GradientCtaButton
              href={content.cta.href}
              label={content.cta.label}
              className="{=$class}"
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default PillarsSection;

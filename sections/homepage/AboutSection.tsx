import GradientCtaButton from "@/components/GradientCtaButton";

type AboutContent = {
  heading: string;
  headingEmphasis: string;
  description: string;
  cta: {
    label: string;
    href: string;
  };
  leaders: Array<{
    name: string;
    position: string;
    image: string;
    problem: string;
    solution: string;
  }>;
};

const defaultContent: AboutContent = {
  heading: "Designed for Every",
  headingEmphasis: "Leader.",
  description:
    "From boardroom foresight to on-ground execution - Efforti adapts to every leadership layer with clarity, automation, and intelligent action.",
  cta: {
    label: "Download Leadership Playbook",
    href: "#",
  },
  leaders: [
    {
      name: "Alexandra Pierce",
      position: "CEO",
      image: "/images/peoplevector/ceo.png",
      problem:
        "No real-time visibility, scattered communication, delayed escalations.",
      solution:
        "Executive clarity dashboard + predictive risk signals keep the boardroom ahead of issues.",
    },
    {
      name: "Jordan Rivera",
      position: "Senior Manager",
      image: "/images/peoplevector/manager.png",
      problem: "Coordination overload, reporting fatigue, unclear ownership.",
      solution:
        "Automated follow-ups, alignment insights, and RCA intelligence keep teams synchronized without the grind.",
    },
    {
      name: "Taylor Chen",
      position: "Project Manager",
      image: "/images/peoplevector/female.png",
      problem:
        "Tracking progress manually, cross-team blockers, inconsistent reporting.",
      solution:
        "Workflow automation, blocker radar, and structured project planning intelligence remove uncertainty day-to-day.",
    },
  ],
};

const AboutSection = ({
  content = defaultContent,
}: {
  content?: AboutContent;
}) => {
  const leaderPointers = content.leaders;
  return (
    <>
      {/* <!-- =========================
      About section
      ===========================--> */}
      <section className="relative pt-[70px] pb-14 md:pb-16 lg:pb-[70px] xl:pb-[70px] bg-background-3  max-sm:pt-10 max-sm:pb-10">
        <div className="main-container flex flex-col gap-4 md:gap-[70px]">
          <div className="flex flex-col items-center text-center gap-y-4">
            <h2
              data-ns-animate
              data-delay="0.1"
              className="max-w-[750px] mx-auto max-sm:max-w-[320px]"
            >
              {content.heading}
              <span className="text-gradient-strong">
                {" "}
                {content.headingEmphasis}
              </span>
            </h2>
            <p
              data-ns-animate
              data-delay="0.2"
              className="max-w-[850px] max-sm:max-w-[300px]"
            >
              {content.description}
            </p>
          </div>

          <div className="relative z-0 mt-[10px] stack-cards js-stack-cards">
            {leaderPointers.map((data, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  className={`relative z-0 stack-cards__item js-stack-cards__item ${""}`}
                  style={{
                    marginTop: index === 0 ? 0 : "var(--stack-cards-gap)",
                  }}
                  key={data.name}
                >
                  <div className="w-full h-full bg-white  absolute -z-10 overflow-hidden rounded-[20px]">
                    <figure
                      data-ns-animate
                      data-delay="0.5"
                      data-direction="right"
                      data-offset="100"
                      data-start="top 10%"
                      className={`-z-10 absolute lg:-top-[170%] md:-top-[65%] sm:-top-[75%] select-none -top-[110%] size-[1060px] pointer-events-none ${
                        isEven
                          ? "-right-[75%] lg:-right-[40%] md:-right-[70%] md:rotate-[60deg] rotate-[10deg]"
                          : "-left-[75%] lg:-left-[40%] md:-left-[70%] md:-rotate-[60deg] -rotate-[10deg]"
                      }`}
                    >
                      <img src="./images/ns-img-502.png" alt="gradient" />
                    </figure>
                  </div>
                  <div
                    className={`flex flex-col lg:flex-row ${
                      isEven ? "" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div
                      className={`sm:flex-1/2 lg:py-16 py-10 sm:py-6 md:py-10 sm:px-0 px-6 ${
                        isEven
                          ? "lg:pl-14 sm:pl-10 sm:text-left"
                          : "lg:pr-14 sm:pr-10 sm:text-right"
                      }`}
                    >
                      <div className="md:max-w-[620px] max-w-[640px] sm:mx-0 mx-auto text-center sm:text-inherit space-y-4">
                        <div className="flex items-start gap-3 text-primary">
                          <span className="text-[56px] leading-none font-black drop-shadow-sm">
                            “
                          </span>
                          <p className="text-heading-4 sm:text-heading-3 font-semibold text-secondary  leading-tight">
                            {data.position}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-red-200 bg-red-50/80 shadow-sm p-5 sm:p-6 text-left">
                          <p className="text-tagline-1 font-semibold text-secondary  mb-2 uppercase tracking-[0.14em]">
                            Problem
                          </p>
                          <p
                            data-ns-animate
                            data-delay="0.1"
                            className="text-body-2 sm:text-body-1 text-secondary/90  leading-relaxed"
                          >
                            {data.problem}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-green-200 bg-green-50/80 shadow-sm p-5 sm:p-6 text-left">
                          <p className="text-tagline-1 font-semibold text-green-700 mb-2 uppercase tracking-[0.14em]">
                            Solution
                          </p>
                          <p
                            data-ns-animate
                            data-delay="0.1"
                            className="text-body-2 sm:text-body-1 font-semibold text-secondary  leading-relaxed"
                          >
                            {data.solution}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="sm:flex-1/2 lg:pe-[42px] 2xl:pe-[100px]">
                      <div className="relative h-full">
                        <figure
                          data-ns-animate
                          data-delay="0.4"
                          data-direction="left"
                          data-offset="100"
                          className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto ${
                            isEven ? "md:right-0" : "md:left-0"
                          }`}
                        >
                          <img
                            src={data.image}
                            alt="shape"
                            className="w-full h-full"
                          />
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div data-ns-animate data-delay="0.5" className="text-center">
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

export default AboutSection;

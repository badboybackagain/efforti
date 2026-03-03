import Image from "next/image";
import GradientCtaButton from "@/components/GradientCtaButton";

type HowDifferentContent = {
  badge: string;
  heading: string;
  headingEmphasis: string;
  image: string;
  cta?: {
    label: string;
    href: string;
  };
  items: string[];
};

const defaultContent: HowDifferentContent = {
  badge: "Why Choose us",
  heading: "How Efforti is",
  headingEmphasis: "Different",
  image: "/images/how-efforti-different-3.png",
  items: [
    "Positive enforceability: Efforti comes to users across channels, removing the need for manual logins or updates.",
    "Strategic + Tactical: Combines higher-level alignment with task-level clarity.",
    "Work + Personal Blend: Supports managing workload alongside personal productivity in one platform.",
    "AI-powered foresight: Predicts risks and flags effort misalignment early for proactive leadership intervention.",
  ],
};

const HowEffortiDifferent = ({
  content = defaultContent,
}: {
  content?: HowDifferentContent;
}) => {
  const TickIconInvert = () => {
    return (
      <svg
        width="18"
        height="18"
        viewBox="0 0 18 18"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect width="18" height="18" rx="9" fill="#ffffff" />
        <path
          d="M8.31661 12.7561L13.7491 7.42144C14.0836 7.0959 14.0836 6.5697 13.7491 6.24416C13.4145 5.91861 12.8736 5.91861 12.539 6.24416L7.7116 10.9901L5.46096 8.78807C5.12636 8.46253 4.58554 8.46253 4.25095 8.78807C3.91635 9.11362 3.91635 9.63982 4.25095 9.96536L7.1066 12.7561C7.27347 12.9184 7.49253 13 7.7116 13C7.93067 13 8.14974 12.9184 8.31661 12.7561Z"
          fill="#000000"
        />
      </svg>
    );
  };
  const differentPointers = content.items;
  return (
    //     <!-- =========================
    // Why Choose Us section
    // ===========================-->

    <section className="xl:py-[100px] lg:py-[90px] md:py-20 py-16 overflow-hidden bg-[#171717]">
      <div className="main-container">
        <div className="grid grid-cols-12 lp:gap-[100px] xl:gap-20 lg:gap-14 lg:gap-y-0 gap-y-8 md:gap-y-14 items-center">
          <div className="col-span-12 lp:col-span-7 max-lg:order-1 lg:col-span-6">
            <div className="max-w-[704px] lg:mx-0 mx-auto">
              {/* <!-- feature img 2  --> */}
              <div className="relative w-full xl:max-w-[504px] sm:max-w-[400px] max-w-[300px] lg:mx-0 mx-auto">
                {/* <!-- feature img 1  --> */}
                <Image
                  data-ns-animate
                  data-delay="0.1"
                  data-offset="100"
                  width={1000}
                  height={1000}
                  src={content.image}
                  alt="features"
                  className="w-full h-full object-cover"
                />
                {/* <!-- feature img 1 dark  --> */}
                {/* <img
                  data-ns-animate
                  data-delay="0.1"
                  data-offset="100"
                  src="/images/ns-img-dark-55.png"
                  alt="features"
                  className="w-full h-full object-cover hidden "
                /> */}

                {/* <!-- feature img 2  --> */}
                {/* <figure
                  data-ns-animate
                  data-delay="0.3"
                  data-direction="right"
                  data-offset="100"
                  data-spring="true"
                  data-duration="2"
                  className="absolute xl:top-[38%] top-[40%] right-0 xl:-right-7 xl:max-w-[253px] sm:max-w-[200px] max-w-[150px] w-full z-10"
                >
                  <img
                    src="/images/ns-img-97.png"
                    alt="features"
                    className="w-full h-full "
                  />
                  <img
                    src="/images/ns-img-dark-70.png"
                    alt="features"
                    className="w-full h-full hidden "
                  />
                </figure> */}

                {/* <!-- feature img 3  --> */}
                {/* <figure
                  data-ns-animate
                  data-delay="0.4"
                  data-direction="right"
                  data-offset="100"
                  data-spring="true"
                  data-duration="2"
                  className="absolute bottom-10  shadow-xl xl:bottom-1/12 right-0 xl:max-w-[395px] sm:max-w-[300px] max-w-[200px] w-full rounded-[10px] overflow-hidden"
                >
                  <img
                    src="/images/ns-img-96.png"
                    alt="features"
                    className="w-full h-full "
                  />
                  <img
                    src="/images/ns-img-dark-69.png"
                    alt="features"
                    className="w-full h-full hidden "
                  />
                </figure> */}
              </div>
            </div>
          </div>
          <div className="col-span-12 lp:col-span-5 max-lg:order-0 lg:col-span-6">
            <div className="space-y-8">
              <div className="space-y-5">
                <span
                  data-ns-animate
                  data-delay="0.1"
                  className="badge"
                  style={{
                    background: "#ffffff",
                    border: "2px solid #343434",
                    fontWeight: "500",
                  }}
                >
                  {content.badge}
                </span>
                <div className="space-y-3">
                  <h2
                    data-ns-animate
                    data-delay="0.2"
                    className="max-w-[521px] text-white"
                  >
                    {content.heading}
                    <span className="text-gradient-strong">
                      {" "}
                      {content.headingEmphasis}
                    </span>
                  </h2>
                </div>
              </div>
              <div>
                <ul className="space-y-2">
                  {differentPointers.map((text, index) => (
                    <li
                      key={index}
                      data-ns-animate
                      data-delay={(0.4 + index * 0.1).toFixed(1)}
                      className="p-2 flex items-start gap-4"
                    >
                      <div className="w-3 h-3" style={{ marginTop: "3px" }}>
                        <TickIconInvert />
                      </div>{" "}
                      <span className="text-tagline-1 text-white ">
                        {text}
                      </span>
                    </li>
                  ))}
                  {/* <li
                    data-ns-animate
                    data-delay="0.5"
                    className="p-2 flex items-center gap-4"
                  >
                    <span className="ns-shape-9 text-[36px] text-secondary ">
                      {" "}
                    </span>
                    <span className="text-tagline-1 font-medium text-secondary ">
                      Designed to be both scalable and secure.
                    </span>
                  </li>
                  <li
                    data-ns-animate
                    data-delay="0.6"
                    className="p-2 flex items-center gap-4"
                  >
                    <span className="ns-shape-12 text-[36px] text-secondary ">
                      {" "}
                    </span>
                    <span className="text-tagline-1 font-medium text-secondary ">
                      Feature powered by artificial intelligence.
                    </span>
                  </li>
                  <li
                    data-ns-animate
                    data-delay="0.7"
                    className="p-2 flex items-center gap-4"
                  >
                    <span className="ns-shape-21 text-[36px] text-secondary ">
                      {" "}
                    </span>
                    <span className="text-tagline-1 font-medium text-secondary ">
                      It offers both scalability and robust security.
                    </span>
                  </li> */}
                </ul>
              </div>
              {content.cta ? (
                <div data-ns-animate data-delay="0.8">
                  <GradientCtaButton
                    href={content.cta.href}
                    label={content.cta.label}
                    className="w-full sm:w-auto"
                  />
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowEffortiDifferent;

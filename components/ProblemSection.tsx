type ProblemSectionData = {
  badge?: string;
  heading?: string;
  gradientHeading?: string;
  problemPointers?: string[];
  ctaRoute?: string;
  ctaText?: string;
};

type ProblemSectionProps = {
  problemSection?: ProblemSectionData;
};

const ProblemSection = ({ problemSection }: ProblemSectionProps) => {
  const {
    badge = "Problem Statement",
    heading = "The Leadership struggle: Work moves fast,",
    gradientHeading = "but visibility moves slow.",
    problemPointers = [],
    ctaRoute,
    ctaText,
  } = problemSection || {};
  return (
    <>
      {/* 
      <!-- =========================
ProblemSection
===========================--> */}
      <section className="relative py-14 max-[426px]:py-10 md:py-16 lg:py-[88px] xl:py-[100px] bg-background-3  overflow-hidden">
        <div className="main-container">
          <div className="flex items-center flex-wrap lg:flex-nowrap gap-8 lg:gap-4 xl:gap-8">
            <div className="w-full lg:w-3/5">
              <div className="mb-8 max-[426px]:mb-5 space-y-5 text-center sm:text-left max-[426px]:text-left">
                <span
                  data-ns-animate
                  data-delay="0.1"
                  style={{
                    background: "#ffffff",
                    border: "2px solid #343434",
                    fontWeight: "500",
                  }}
                  className="badge"
                >
                  {badge}
                </span>
                <h2 data-ns-animate data-delay="0.2">
                  {heading}
                  <span className="text-gradient-strong">
                    {` ${gradientHeading}`}
                  </span>
                  <br className="hidden lg:block" />
                </h2>
              </div>

              <ul className="list-none space-y-4 mb-14 max-[426px]:mb-10">
                {problemPointers.map((data, index) => (
                  <li
                    key={index}
                    data-ns-animate
                    data-delay="0.3"
                    className="flex items-center gap-2"
                  >
                    <img
                      className="size-5"
                      src="/svg/extras/cross.svg"
                      alt="cross"
                    />

                    <span className="text-secondary ">{data}</span>
                  </li>
                ))}
              </ul>

              {ctaRoute && ctaText ? (
                <div
                  data-ns-animate
                  data-delay="0.4"
                  data-direction="left"
                  data-offset="50"
                  className="w-[90%] md:w-auto flex justify-center md:justify-start mx-auto md:mx-0"
                >
                  <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                    <a
                      href={ctaRoute}
                      className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                    >
                      <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                        {ctaText}
                      </span>

                      <div className="relative overflow-hidden size-6">
                        {/* <!-- one  --> */}
                        <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                          >
                            <path d="M11 5H13V7H11V5Z" />
                            <path d="M5 5H7V7H5V5Z" />
                            <path d="M14 8H16V10H14V8Z" />
                            <path d="M8 8H10V10H8V8Z" />
                            <path d="M17 11H19V13H17V11Z" />
                            <path d="M11 11H13V13H11V11Z" />
                            <path d="M14 14H16V16H14V14Z" />
                            <path d="M8 14H10V16H8V14Z" />
                            <path d="M11 17H13V19H11V17Z" />
                            <path d="M5 17H7V19H5V17Z" />
                          </svg>
                        </span>

                        {/* <!-- two  --> */}
                        <span className="group-hover/btn-v2:translate-x-6 absolute -translate-x-2 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                          >
                            <path d="M11 5H13V7H11V5Z" />
                            <path d="M5 5H7V7H5V5Z" />
                            <path d="M14 8H16V10H14V8Z" />
                            <path d="M8 8H10V10H8V8Z" />
                            <path d="M17 11H19V13H17V11Z" />
                            <path d="M11 11H13V13H11V11Z" />
                            <path d="M14 14H16V16H14V14Z" />
                            <path d="M8 14H10V16H8V14Z" />
                            <path d="M11 17H13V19H11V17Z" />
                            <path d="M5 17H7V19H5V17Z" />
                          </svg>
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="lg:flex-1/2 lg:pe-[42px]">
              <div
                data-ns-animate
                data-delay="0.5"
                data-direction="right"
                className="relative h-full max-lg:max-w-[525px] max-lg:mx-auto"
              >
                <figure className="absolute max-w-[122px] w-full -rotate-[30deg] left-30 -top-55 hidden md:block">
                  <img
                    src="/images/ns-img-174.png"
                    alt="shape"
                    className="w-full h-fill "
                  />
                </figure>
                <figure className="lg:absolute lg:right-0 lg:-bottom-60 max-w-[375px] max-lg:mx-auto">
                  <img
                    src="/images/problems.png"
                    alt="shape"
                    className="w-full h-full"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default ProblemSection;

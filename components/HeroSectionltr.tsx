type HeroSectionProps = {
  pillText?: string;
  heading: string;
  gradientHeading: string;
  description: string;
  ctaRoute: string;
  ctaText: string;
  rightImage: string;
  textBelowCTA?: string;
};

export default function HeroSectionltr({
  pillText,
  heading,
  gradientHeading,
  description,
  ctaRoute,
  ctaText,
  rightImage,
  textBelowCTA,
}: HeroSectionProps) {
  return (
    //       <!-- =========================
    // Hero section
    // ===========================-->
    <section className="hero-section pt-[140px] md:pt-[180px] lg:pb-[150px] pb-[50px] bg-[url('/images/ns-img-261.svg')] bg-no-repeat bg-bottom-right">
      <div className="flex items-center lg:flex-row flex-col lp:gap-[42px] lg:gap-8 gap-y-14 max-w-[1920px] mx-auto">
        <div className="2xl:pl-[200px] lp:pl-[150px] xl:pl-[180px] lg:pl-[150px] xl:space-y-14 lg:space-y-10 space-y-8">
          <div className="space-y-5 lg:text-left text-center">
            {pillText ? (
              <span
                data-ns-animate
                data-delay="0.2"
                className="badge capitalize"
                style={{
                  background: "#ffffff",
                  border: "2px solid #343434",
                  fontWeight: "500",
                }}
              >
                {pillText}
              </span>
            ) : null}
            <div className="space-y-4">
              <h2
                data-ns-animate
                data-delay="0.3"
                className="lg:max-w-[645px] md:max-w-[500px] max-sm:mx-5 md:mx-0 mx-auto"
              >
                {heading}
                <span className="text-gradient-strong"> {gradientHeading}</span>
              </h2>
              <p
                data-ns-animate
                data-delay="0.4"
                className="lg:max-w-[595px] sm:max-w-[400px] max-w-[350px] lg:mx-0 mx-auto"
              >
                {description}
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-y-3 items-center md:items-start justify-start text-center md:text-left">
            <div
              data-ns-animate
              data-delay="0.4"
              data-direction="left"
              data-offset="50"
              data-instant
              className="w-[90%] md:w-auto flex justify-center md:justify-start"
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
            {textBelowCTA ? (
              <p
                data-ns-animate
                data-delay="0.4"
                className="lg:max-w-[595px] sm:max-w-[400px] max-w-[350px] lg:mx-0 mx-auto text-sm"
              >
                {textBelowCTA}
              </p>
            ) : null}
          </div>
        </div>
        <div>
          <div className="relative w-full max-w-[380px] min-[425px]:max-w-[360px] sm:max-w-[500px] md:max-w-[700px] lg:max-w-[900px] 2xl:max-w-[1024px] lg:mx-0 mx-auto overflow-hidden">
            <figure
              data-ns-animate
              data-delay="0.8"
              data-duration="1"
              data-direction="right"
              data-offset="80"
              className="opacity-0 relative z-10"
            >
              <img
                src={rightImage}
                alt="Hero banner"
                className="w-full h-full object-cover shadow rounded-2xl"
              />
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}

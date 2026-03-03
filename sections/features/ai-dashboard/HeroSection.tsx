import VideoModalButton from "@/components/VideoModalButton";

export default function HeroSection() {
  return (
    <section className="pt-[142px] 2xl:pb-10 xl:pb-0 lg:pb-[60px] md:pb-[112px] pb-[80px] relative overflow-hidden">
      <figure
        data-ns-animate
        data-delay="0.1"
        data-offset="5"
        data-instant
        className="absolute inset-0 w-full min-[2550px]:!h-[calc(100%-1px)] h-full"
      >
        <img
          src="/images/ns-img-339.png"
          alt="hero bg banner"
          className="object-cover w-full h-full"
        />
      </figure>
      {/* <!-- section overlay for md devices  --> */}
      <div className="absolute md:hidden size-full bg-linear-to-t from-white from-58% blur-[18px] w-[120%] left-1/2 -translate-x-1/2 to-transparent"></div>

      <div className="main-container">
        <div className="relative w-full md:space-y-0 space-y-10">
          {/* <!-- hero img --> */}
          <figure
            data-ns-animate
            data-delay="0.1"
            data-instant
            className="lp:!max-w-[1290px] xl:max-w-[1140px] max-w-[900px] mx-auto w-full lp:!h-[925px] lg:h-[580px] md:h-[384px] p-2 bg-accent/40 rounded-[20px] overflow-hidden"
          >
            <img
              src="/images/ns-img-327.png"
              alt="hero"
              className="object-cover rounded-[16px]"
            />
          </figure>

          {/* <!-- hero content  --> */}
          <div className="md:absolute lp:!max-w-[1290px] xl:max-w-[1140px] max-w-[900px] w-full mx-auto lp:!bottom-[90px] xl:bottom-[66px] lg:bottom-[-9%] bottom-[-25%] md:left-1/2 md:-translate-x-1/2 z-1">
            <div className="xl:space-y-10.5 space-y-8">
              {/* <!-- text + btn  --> */}
              <div className="xl:space-y-14 space-y-7">
                <div className="space-y-3 md:text-left text-center">
                  <h2 data-ns-animate data-delay="0.2" data-instant>
                    A Real-Time Intelligence Dashboard for Leadership Clarity
                  </h2>
                  <p
                    data-ns-animate
                    data-delay="0.3"
                    data-instant
                    className="md:max-w-[612px] max-w-[400px] text-[18px] font-normal leading-[150%] md:text-left text-center"
                  >
                    Efforti’s AI Dashboards turn scattered updates and invisible
                    effort into a live, leadership-grade intelligence system.
                    Leaders see execution truth in real time—workloads,
                    blockers, alignment, priorities, and risks—without chasing a
                    single update.
                  </p>
                </div>
                {/* <!-- btns --> */}
                <div className="flex md:flex-row flex-col gap-y-3 md:gap-y-0 items-center justify-start gap-x-4">
                  <div
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="50"
                    data-instant
                    className="w-[90%] md:w-auto"
                  >
                    <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                      <a
                        href="/features/ai-dashboard"
                        className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                      >
                        <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                          Explore AI Dashboards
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

                  <div
                    data-ns-animate
                    data-delay="0.5"
                    data-direction="left"
                    data-offset="50"
                    data-instant
                    className="group w-[90%] md:w-auto"
                  >
                    <VideoModalButton
                      videoSrc="https://www.youtube.com/embed/HWdg33EGqro?rel=0&autoplay=1"
                      title="Efforti AI Video"
                      className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 group-hover:bg-secondary group-hover:scale-101 text-center transition-all duration-500 ease-in-out font-normal text-nowrap lowercase bg-[#EAECEB] border-stroke-7 text-secondary group-hover:text-accent px-6 py-2.5 text-tagline-1 md:px-8 md:py-3.5 w-full md:w-auto mx-auto md:mx-0"
                    >
                      <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                        See How Execution Really Works ?
                      </span>
                    </VideoModalButton>
                  </div>
                </div>
              </div>

              {/* <!-- divider  --> */}
              <div className="divider h-px bg-stroke-1 origin-center hidden lg:block w-0"></div>

              {/* <!-- image  --> */}
            </div>
          </div>
        </div>
      </div>

      {/* <!-- section overlay for md or upper   --> */}
      <div
        data-ns-animate
        data-delay="0.2"
        data-instant
        className="absolute min-[2550px]:!bottom-[-25%] hidden md:block 2xl:bottom-[-10%] lg:bottom-0 md:bottom-[-6%] bottom-0 w-[120%] left-1/2 -translate-x-1/2"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1920 935"
          fill="none"
        >
          <g filter="url(#filter0_f_3495_21115)">
            <path
              d="M-107 239.128L822.153 289.929L1920 204V1320H-107V239.128Z"
              fill="white"
            />
          </g>
          <defs>
            <filter
              id="filter0_f_3495_21115"
              x="-311"
              y="0"
              width="2435"
              height="1524"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="BackgroundImageFix"
                result="shape"
              />
              <feGaussianBlur
                stdDeviation="102"
                result="effect1_foregroundBlur_3495_21115"
              />
            </filter>
          </defs>
        </svg>
      </div>
    </section>
  );
}

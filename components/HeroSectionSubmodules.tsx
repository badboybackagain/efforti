import VideoModalButton from "@/components/VideoModalButton";

type HeroSectionData = {
  title?: string;
  subtitle?: string;
  centerImage?: string;
  leftImage?: string;
  rightImage?: string;
  extremeLeftImage?: string;
  extremeRightImage?: string;
  heading?: string;
  gradientHeading?: string;
  description?: string;
};

type HeroSectionSubmodulesProps = {
  heroSectionData?: HeroSectionData;
};

const HeroSectionSubmodules = ({
  heroSectionData = {},
}: HeroSectionSubmodulesProps) => {
  const combinedHeadingLength = `${heroSectionData?.heading ?? ""}${
    heroSectionData?.gradientHeading ?? ""
  }`.length;
  const HeadingTag: "h1" | "h2" = combinedHeadingLength > 25 ? "h2" : "h1";

  return (
    //           {/* <!-- =========================
    // Hero section
    // ===========================--> */}
    <section
      className="bg-background-4 lg:pb-[100px] pb-16 lg:pt-[234px] pt-[150px] relative overflow-hidden"
      id="hero"
    >
      {/* <!-- BG Dot --> */}
      <div
        data-ns-animate
        data-delay="1"
        data-duration="2"
        data-spring
        data-offset="0"
        className="absolute opacity-0 animate-pulse -z-0 max-md:w-full top-[10%] lg:top-[8%] left-1/2 -translate-x-1/2"
      >
        <img
          src="/images/ns-img-hero-dot-bg.png"
          alt="Hero background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="absolute z-0 top-5 left-1/2 -translate-x-1/2 h-full max-w-[1290px] flex justify-between lg:gap-[239px] sm:gap-[200px] gap-[150px]">
        <div
          data-hero-line
          className="lp:block hidden w-px h-full bg-gradient-to-b from-[#DFE4EB] to-transparent  opacity-70"
        ></div>
        <div
          data-hero-line
          className="lp:block hidden w-px h-full bg-gradient-to-b from-[#DFE4EB] to-transparent  opacity-70"
        ></div>
        <div
          data-hero-line
          className="lg:block hidden w-px h-full bg-gradient-to-b from-[#DFE4EB] to-transparent  opacity-70"
        ></div>
        <div
          data-hero-line
          className="w-px h-full bg-gradient-to-b from-[#DFE4EB] to-transparent  opacity-70"
        ></div>
        <div
          data-hero-line
          className="w-px h-full bg-gradient-to-b from-[#DFE4EB] to-transparent  opacity-70"
        ></div>
        <div
          data-hero-line
          className="w-px h-full bg-gradient-to-b from-[#DFE4EB] to-transparent  opacity-70"
        ></div>
      </div>
      <div className="main-container mb-[100px]">
        <div className="space-y-14 text-center">
          <div className="space-y-4">
            <HeadingTag
              data-ns-animate
              data-delay="0.2"
              className="mx-auto max-w-[886px] w-full"
            >
              {heroSectionData?.heading}
              <span className="text-gradient-strong">
                {" "}
                {heroSectionData?.gradientHeading}
              </span>
            </HeadingTag>
            <p
              data-ns-animate
              data-delay="0.3"
              className="mx-auto max-w-[700px] w-full"
            >
              {heroSectionData?.description}
            </p>
          </div>

          <div className="flex md:flex-row flex-col gap-y-3 md:gap-y-0 items-center justify-center gap-x-4 mb-4">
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
                  href="/contact/book-demo"
                  className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                >
                  <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                    Start Free Trial
                  </span>

                  <div className="relative overflow-hidden size-6">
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
              className="w-[90%] md:w-auto"
            >
              <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                <VideoModalButton
                  videoSrc="https://www.youtube.com/embed/HWdg33EGqro?rel=0&autoplay=1"
                  title="Efforti AI Video"
                  className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-gray-v2 group-hover/btn-v2:btn-secondary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                >
                  <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                    Explore Full Dashboard Suite
                  </span>

                  <div className="relative overflow-hidden size-6">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      id="Layer_1"
                      data-name="Layer 1"
                      viewBox="0 0 24 24"
                      width={22}
                      height={22}
                    >
                      <path d="M22,16.051V7.5c0-2.481-2.019-4.5-4.5-4.5H6.5c-2.481,0-4.5,2.019-4.5,4.5v8.551c-1.14,.232-2,1.242-2,2.449,0,1.379,1.122,2.5,2.5,2.5H21.5c1.378,0,2.5-1.121,2.5-2.5,0-1.208-.86-2.217-2-2.449ZM3,7.5c0-1.93,1.57-3.5,3.5-3.5h11c1.93,0,3.5,1.57,3.5,3.5v8.5h-5.5c-.133,0-.26,.053-.354,.146l-.854,.854h-4.586l-.854-.854c-.094-.094-.221-.146-.354-.146H3V7.5Zm18.5,12.5H2.5c-.827,0-1.5-.673-1.5-1.5s.673-1.5,1.5-1.5h5.793l.854,.854c.094,.094,.221,.146,.354,.146h5c.133,0,.26-.053,.354-.146l.854-.854h5.793c.827,0,1.5,.673,1.5,1.5s-.673,1.5-1.5,1.5Z" />
                      </svg>
                    </div>
                </VideoModalButton>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div data-ns-animate data-delay="0.2" data-offset="90">
        <div className="flex gap-4 justify-center items-center overflow-y-auto overflow-x-hidden scroll-bar">
          <figure className="rounded-[20px] overflow-hidden max-h-[380px] min-w-[257px] w-full ml-4">
            <img
              src="/images/ns-img-133.jpg"
              className="w-full h-full object-cover"
              alt="hero-slide-1"
            />
          </figure>
          <figure className="rounded-[20px] overflow-hidden max-h-[380px] min-w-[257px] w-full">
            <img
              src={heroSectionData.extremeLeftImage}
              className="w-full h-full object-cover"
              alt="hero-slide-2"
            />
          </figure>
          <figure className="rounded-[20px] overflow-hidden max-h-[380px] min-w-[257px] w-full">
            <img
              src={heroSectionData.leftImage}
              className="w-full h-full object-cover"
              alt="hero-slide-3"
            />
          </figure>
          <figure className="scroll-expand rounded-[20px] overflow-hidden max-h-[380px] min-w-[500px] w-full">
            <img
              src={heroSectionData.centerImage}
              className="w-full h-full object-cover"
              alt="hero-slide-4"
            />
          </figure>
          <figure className="rounded-[20px] overflow-hidden max-h-[380px] min-w-[257px] w-full">
            <img
              src={heroSectionData.rightImage}
              className="w-full h-full object-cover"
              alt="hero-slide-5"
            />
          </figure>
          <figure className="rounded-[20px] overflow-hidden max-h-[380px] min-w-[257px] w-full">
            <img
              src={heroSectionData.extremeRightImage}
              className="w-full h-full object-cover"
              alt="hero-slide-6"
            />
          </figure>
          <figure className="rounded-[20px] overflow-hidden max-h-[380px] min-w-[257px] w-full">
            <img
              src="/images/ns-img-139.jpg"
              className="w-full h-full object-cover"
              alt="hero-slide-7"
            />
          </figure>
        </div>
      </div>
    </section>
  );
};

export default HeroSectionSubmodules;

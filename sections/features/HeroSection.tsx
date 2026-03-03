import Image from "next/image";

export default function HeroSection() {
  return (
    <>
      {" "}
      {/* <!-- =========================
Feature section
===========================--> */}
      <section id="scene" className="pt-[300px] pb-[200px] bg-background-3">
        {/* <!-- BG Dot --> */}
        <div
          data-ns-animate
          data-delay="1"
          data-duration="2"
          data-spring
          data-offset="0"
          className="absolute opacity-0 animate-pulse -z-0 max-md:w-full top-[10%] lg:top-[20%] left-1/2 -translate-x-1/2"
        >
          <Image
            src="/images/ns-img-hero-dot-bg.png"
            alt="Hero background"
            className="w-full h-full object-cover rotate-180"
            width={698}
            height={235}
            sizes="100vw"
          />
        </div>
        {/* <!-- BG Dot 2 --> */}
        <div
          data-ns-animate
          data-delay="1"
          data-duration="2"
          data-spring
          data-offset="0"
          className="absolute opacity-0 animate-pulse -z-0 max-md:w-full bottom-[5%] lg:bottom-[5%] left-1/2 -translate-x-1/2"
        >
          <Image
            src="/images/ns-img-hero-dot-bg.png"
            alt="Hero background"
            className="w-full h-full object-cover"
            width={698}
            height={235}
            sizes="100vw"
          />
        </div>
        <figure
          data-ns-animate
          data-delay="0.1"
          className="opacity-0 w-[50px] h-[50px] rounded-full absolute right-[7%] top-[30%] md:right-[5%] md:top-[36%] xl:right-[10%] xl:top-[34%] parallax-effect rounded-br-none bg-white  p-[3px]"
          data-parallax-value="2.4"
          data-data-parallax-x="1"
          data-data-parallax-y="-0.7"
        >
          <Image
            src="/images/ns-img-18-1.png"
            alt="Hero shape 4"
            className="w-full h-full"
            width={63}
            height={63}
            sizes="50px"
          />
        </figure>
        <figure
          data-ns-animate
          data-delay="0.1"
          className="opacity-0 w-[50px] h-[50px] rounded-full absolute right-[3%] md:right-[12%] top-[60%] sm:top-[63%] md:top-[68%] xl:right-[14%] xl:top-[67%] hidden md:block parallax-effect rounded-br-none bg-white  p-[3px]"
          data-parallax-value="1.5"
          data-data-parallax-x="-0.8"
          data-data-parallax-y="1"
        >
          <Image
            src="/images/ns-img-19-1.png"
            alt="Hero shape 5"
            className="w-full h-full"
            width={63}
            height={63}
            sizes="50px"
          />
        </figure>
        <figure
          data-ns-animate
          data-delay="0.1"
          className="opacity-0 w-[50px] h-[50px] rounded-full absolute left-[7%] top-[65%] md:left-[8%] md:top-[65%] xl:left-[14%] xl:top-[65%] hidden md:block parallax-effect rounded-br-none bg-white  p-[3px]"
          data-parallax-value="2"
          data-data-parallax-x="1"
          data-data-parallax-y="0.8"
        >
          <Image
            src="/images/ns-img-20-1.png"
            alt="Hero shape 6"
            className="w-full h-full"
            width={63}
            height={63}
            sizes="50px"
          />
        </figure>
        <figure
          data-ns-animate
          data-delay="0.1"
          className="opacity-0 w-[50px] h-[50px] rounded-full absolute left-[13%] top-[27%] md:left-[5%] md:top-[48%] xl:left-[10%] xl:top-[27%] parallax-effect rounded-br-none bg-white  p-[3px]"
          data-parallax-value="1.9"
          data-data-parallax-x="-1"
          data-data-parallax-y="-1"
        >
          <Image
            src="/images/ns-img-21-1.png"
            alt="Hero shape 7"
            className="w-full h-full"
            width={63}
            height={63}
            sizes="50px"
          />
        </figure>

        <div className="main-container">
          <div className="space-y-[70px]">
            {/* <!-- heading  --> */}
            <div className="space-y-5 max-w-[1200px] md:w-full mx-auto text-center">
              <div className="space-y-3">
                <h2 className="text-[60px]" data-ns-animate data-delay="0.2">
                  AI Features Designed for Leaders.
                  <br /> Built for
                  <span className="text-gradient-strong"> Real Execution.</span>
                </h2>
                <p
                  data-ns-animate
                  data-delay="0.3"
                  className="text-secondar w-[75%] mx-auto mt-6"
                >
                  Efforti transforms how leaders run teams by turning scattered
                  work, conversations, and documents into real-time
                  intelligence. It goes beyond traditional project management
                  tools to give leaders clarity, foresight, and predictable
                  execution—without the noise, guesswork, or manual updates.
                </p>

                <div className="flex md:flex-row flex-col gap-y-3 md:gap-y-0 items-center justify-center gap-x-4 mb-4 xl:mt-4 2xl:mt-8">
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
                </div>
              </div>
            </div>

            {/* <!-- feature section  --> */}
          </div>
        </div>
      </section>
    </>
  );
}

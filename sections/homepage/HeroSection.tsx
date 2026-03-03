"use client";
import Image from "next/image";
import { useState } from "react";
import VideoModal from "@/components/VideoModal";

type HeroContent = {
  heading: string;
  headingEmphasis: string;
  description?: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta: {
    label: string;
  };
  video: {
    title: string;
    url: string;
  };
  images: {
    desktop: string;
    mobile: string;
  };
  introText: string;
};

const defaultContent: HeroContent = {
  heading: "Lead with Clarity.",
  headingEmphasis: "Intelligence.",
  description:
    "Efforti is the AI leadership assistant that transforms hidden effort into real-time clarity, enabling leaders to align teams, anticipate risks, and orchestrate execution at speed.",
  primaryCta: {
    label: "Start Free Trial",
    href: "/contact/book-demo",
  },
  secondaryCta: {
    label: "Watch Demo",
  },
  video: {
    title: "Efforti AI Video",
    url: "https://www.youtube.com/embed/HWdg33EGqro?rel=0&autoplay=1",
  },
  images: {
    desktop: "/images/home-dashboard-black.jpg",
    mobile: "/images/home-dashboard-black-mobile.jpg",
  },
  introText:
    "Efforti is the AI leadership assistant that transforms hidden effort into real-time clarity, enabling leaders to align teams, anticipate risks, and orchestrate execution at speed.",
};

const HeroSection = ({ content = defaultContent }: { content?: HeroContent }) => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);

  return (
    <>
      {/* <!-- ==========================Hero=========================== --> */}
      <section className="pt-23 md:px-5 mb-0">
        <div className="z-1 bg-background-13 max-w-[1880px] mx-auto relative pt-20 -mb-2 md:pt-30 border overflow-hidden border-background-12 rounded-3xl xl:rounded-4xl">
          <div
            data-ns-animate
            data-delay="0.3"
            data-instant
            data-direction="up"
            className="hidden md:block absolute w-full h-full top-0 left-0 before:content-[''] before:absolute before:left-[7%] 2xl:before:left-[16%] before:z-10 before:w-px before:h-[100%] before:bg-stroke-3 before:top-0 after:content-[''] after:absolute after:right-[7%] 2xl:after:right-[16%] after:z-10 after:w-px after:h-[100%] after:bg-stroke-3 after:top-0 z-10"
          >
            <div className="absolute w-[100%] h-px bg-stroke-3 top-[44%] xl:top-[43%] before:absolute before:content-[''] before:size-3 before:bg-white before:drop-shadow-[0,1px,2px,#AFB9C6] before:left-[6.3%] 2xl:before:left-[15.7%] before:z-20 before:-top-2 before:ring-6 before:ring-stroke-3 before:rounded-full after:absolute after:content-[''] after:size-3 after:bg-white after:ring-6 after:ring-stroke-3 after:right-[6.3%] 2xl:after:right-[15.7%] after:z-20 after:-top-[7px] after:drop-shadow-[0,1px,2px,#AFB9C6] after:rounded-full"></div>
          </div>

          <div className="main-container relative z-30">
            <div className="text-center mb-12">
              <h1
                className="font-normal mb-3 opacity-0"
                data-ns-animate
                data-instant
                data-delay="0.1"
              >
                {content.heading}
                <br className="hidden md:block" />
                Execute with
                <span className="text-gradient-strong">
                  {" "}
                  {content.headingEmphasis}
                </span>
              </h1>
              {content.description ? (
                <p
                  className="max-w-[750px] mx-auto mb-4"
                  data-ns-animate
                  data-instant
                  data-delay="0.2"
                >
                  {content.description}
                </p>
              ) : null}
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
                      href={content.primaryCta.href}
                      className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                    >
                      <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                        {content.primaryCta.label}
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
                    <button
                      type="button"
                      onClick={() => setIsVideoOpen(true)}
                      className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-gray-v2 group-hover/btn-v2:btn-secondary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                    >
                      <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                        {content.secondaryCta.label}
                      </span>

                      <div className="relative overflow-hidden size-6 mt-1">
                        <svg
                          width="22px"
                          height="22px"
                          viewBox="0 0 24 24"
                          id="Layer_1"
                          data-name="Layer 1"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <circle
                            cx="12"
                            cy="12"
                            r="10.5"
                            fill="none"
                            stroke="#020202"
                            strokeMiterlimit="10"
                            strokeWidth="1.91px"
                          />
                          <polygon
                            fill="none"
                            stroke="#020202"
                            strokeMiterlimit="10"
                            strokeWidth="1.91px"
                            points="17.73 12 9.14 16.77 9.14 7.23 17.73 12"
                          />
                        </svg>
                      </div>
                    </button>
                  </div>
                </div>
              </div>
              {/* <a
                href="#"
                className="top-10 flex items-center justify-center text-center mx-auto gap-3 text-base font-medium text-slate-800 transition hover:text-[var(--primary)]"
              >
                <div
                  className="flex justify-center"
                  data-ns-animate
                  data-delay="0.5"
                  data-direction="left"
                  data-offset="50"
                  data-instant
                >
                  <svg
                    width="16px"
                    height="16px"
                    viewBox="0 0 24 24"
                    className="mt-1 mr-1"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M3 15C3 17.8284 3 19.2426 3.87868 20.1213C4.75736 21 6.17157 21 9 21H15C17.8284 21 19.2426 21 20.1213 20.1213C21 19.2426 21 17.8284 21 15"
                      stroke="#000000"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    <path
                      d="M12 3V16M12 16L16 11.625M12 16L8 11.625"
                      stroke="#000000"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span>Download the Leadership Clarity Playbook</span>
                </div>
              </a> */}
            </div>

            {/* <!-- banner --> */}
            <figure
              data-ns-animate
              data-delay="0.4"
              data-instant
              className="max-w-[620px] -mb-3 lg:max-w-[840px] xl:max-w-[1000px] 2xl:max-w-[1016px] min-[1800px]:!max-w-[1166px] mx-auto shadow-xl"
            >
              <Image
                src={content.images.mobile}
                alt="Hero banner"
                width={1000}
                height={1000}
                className="w-full h-full object-cover rounded-2xl md:hidden"
                sizes="(max-width: 1024px) 90vw, 1166px"
                priority
              />
              <Image
                src={content.images.desktop}
                alt="Hero banner"
                width={1000}
                height={1000}
                className="w-full h-full object-cover rounded-2xl hidden md:block"
                sizes="(max-width: 1024px) 90vw, 1166px"
                priority
              />
            </figure>
          </div>
        </div>
      </section>

      {/* Video Demo */}

      <VideoModal
        isOpen={isVideoOpen}
        onClose={() => setIsVideoOpen(false)}
        videoSrc={content.video.url}
        title={content.video.title}
      />

      {/* <!-- =========================
What We Do section
===========================--> */}
      <section className="max-[1920px]:px-5 mt-10">
        <div
          className="bg-secondary max-w-[1880px] rounded-3xl xl:rounded-4xl py-10 px-5 mx-auto overflow-hidden"
          data-ns-animate
          data-delay="0.2"
        >
          <div className="max-w-[1400px] mx-auto py-16 lg:py-20 xl:py-30">
            <div
              data-ns-animate
              data-delay="0.1"
              data-offset="200"
              className="absolute -z-0 left-27 -top-50 -translate-x-1/2 w-[600px] h-[600px] rotate-[205deg] select-none pointer-events-none"
            >
              <figure>
                <Image
                  className="size-full object-cover object-top"
                  src="/images/ns-img-493.png"
                  alt="Decorative gradient background"
                  width={938}
                  height={939}
                  sizes="600px"
                />
              </figure>
            </div>
            <div
              data-ns-animate
              data-delay="0.1"
              data-offset="200"
              className="absolute -z-0 -right-60 -bottom-50 w-[600px] h-[600px] rotate-[-305deg] select-none pointer-events-none"
            >
              <figure>
                <Image
                  className="size-full object-cover object-top"
                  src="/images/ns-img-493.png"
                  alt="Decorative gradient background"
                  width={938}
                  height={939}
                  sizes="600px"
                />
              </figure>
            </div>
            <h2
              data-ns-animate
              data-delay="0.1"
              data-split-type="words"
              className="split-text-team-title text-center text-accent font-inter-tight font-light text-heading-5 sm:text-heading-4 md:text-heading-3 lg:text-heading-2 xl:text-heading-1 2xl:text-[68px] 2xl:leading-[120%] wrap-break-word"
            >
              {content.introText}
            </h2>
          </div>
        </div>
      </section>
    </>
  );
};

export default HeroSection;

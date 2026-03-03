"use client";

import { useState } from "react";

const FeatureAvailableIcon = ({ muted = false }: { muted?: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <rect
      width="18"
      height="18"
      rx="9"
      className={muted ? "fill-secondary/20" : "fill-secondary "}
    />
    <path
      d="M8.31661 12.7561L13.7491 7.42144C14.0836 7.0959 14.0836 6.5697 13.7491 6.24416C13.4145 5.91861 12.8736 5.91861 12.539 6.24416L7.7116 10.9901L5.46096 8.78807C5.12636 8.46253 4.58554 8.46253 4.25095 8.78807C3.91635 9.11362 3.91635 9.63982 4.25095 9.96536L7.1066 12.7561C7.27347 12.9184 7.49253 13 7.7116 13C7.93067 13 8.14974 12.9184 8.31661 12.7561Z"
      className="fill-white "
    />
  </svg>
);

const FeatureNotAvailableIcon = ({ muted = false }: { muted?: boolean }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 18 18"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <rect
      width="18"
      height="18"
      rx="9"
      className={muted ? "fill-secondary/20" : "fill-secondary"}
    />
    <path
      d="M6.5 6.5L11.5 11.5M11.5 6.5L6.5 11.5"
      stroke={muted ? "rgba(9, 30, 66, 0.45)" : "white"}
      strokeWidth="1.8"
      strokeLinecap="round"
    />
  </svg>
);

export default function ComparisonSection() {
  const [activePlan, setActivePlan] = useState<
    "free" | "growth" | "enterprise"
  >("free");

  const capabilities = [
    "Leadership Dashboards",
    "Predictive Insights",
    "AI Leadership Layer",
    "Full Workflow Automation",
    "AccessControl & Governance",
    "Dedicated Success Manager",
  ];

  const planFeatures: Record<"free" | "growth" | "enterprise", boolean[]> = {
    free: [true, false, false, false, false, false],
    growth: [true, true, true, true, false, false],
    enterprise: [true, true, true, true, true, true],
  };

  return (
    <>
      {/* <!-- =========================
Pricing section
===========================--> */}
      <section
        data-ns-animate
        data-delay="0.1"
        // className="pb-20 md:pb-[100px] lg:pb-[150px] xl:pb-[200px] xl:pt-[180px] md:pt-42 sm:pt-36 pt-32"
      >
        <div className="max-w-[1440px] w-full mx-auto rounded-2xl space-y-[70px] bg-background-1  py-[100px] px-5 md:px-6 lg:px-10 xl:px-16">
          <div className="max-w-2xl mx-auto text-center space-y-3">
            {/* <span
              data-ns-animate
              data-delay="0.2"
              className="badge badge-cyan-v2"
            >
              Our pricing
            </span> */}
            <h2 data-ns-animate data-delay="0.3">
              Why Efforti wins where project tools and generic AI assistants
              <span className="text-gradient-strong"> fall short.</span>
            </h2>
          </div>
          <div className="md:hidden">
            <div className="flex flex-wrap justify-center gap-2 rounded-full bg-white/70 p-2">
              <button
                type="button"
                onClick={() => setActivePlan("free")}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  activePlan === "free"
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary"
                }`}
              >
                Free
              </button>
              <button
                type="button"
                onClick={() => setActivePlan("growth")}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  activePlan === "growth"
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary"
                }`}
              >
                Growth
              </button>
              <button
                type="button"
                onClick={() => setActivePlan("enterprise")}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  activePlan === "enterprise"
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary"
                }`}
              >
                Enterprise
              </button>
            </div>

            <div className="mt-6">
              {activePlan === "free" && (
                <div className="rounded-[20px] py-8 px-6 bg-background-3 space-y-8">
                  <div>
                    <p className="text-tagline-1 text-secondary/60 font-medium mb-3">
                      Starter
                    </p>
                    <h3 className="text-heading-5 font-normal text-secondary">
                      Free
                    </h3>
                    <p className="text-secondary/60">Free plan for all users</p>
                  </div>
                  <a
                    href="/contact"
                    className="btn btn-white hover:btn-primary btn-md w-full before:content-none first-letter:uppercase"
                  >
                    Get started
                  </a>
                </div>
              )}
              {activePlan === "growth" && (
                <div className="rounded-[20px] relative py-8 px-6 bg-secondary overflow-hidden">
                  <div className="absolute z-20 h-full w-full -top-28 -right-20">
                    <img src="./images/ns-img-496.png" alt="pricing bg" />
                  </div>
                  <div className="relative z-30 space-y-8">
                    <div>
                      <p className="text-tagline-1 text-accent/60 font-medium mb-3">
                        Growth
                      </p>
                      <h3 className="text-heading-5 font-normal text-accent">
                        Growth
                      </h3>
                      <p className="text-accent/60">Plans for advanced users</p>
                    </div>
                    <a
                      href="/contact"
                      className="btn btn-primary hover:btn-white btn-md w-full before:content-none first-letter:uppercase"
                    >
                      Get started
                    </a>
                  </div>
                </div>
              )}
              {activePlan === "enterprise" && (
                <div className="rounded-[20px] py-8 px-6 bg-background-3 space-y-8">
                  <div>
                    <p className="text-tagline-1 text-secondary/60 font-medium mb-3">
                      Enterprise
                    </p>
                    <h3 className="text-heading-5 font-normal text-secondary">
                      Enterprise
                    </h3>
                    <p className="text-secondary/60">
                      Contact us for enterprise users
                    </p>
                  </div>
                  <a
                    href="/contact"
                    className="btn hover:btn-primary btn-white btn-md w-full before:content-none first-letter:uppercase"
                  >
                    Get started
                  </a>
                </div>
              )}
            </div>

            <ul className="mt-8 space-y-4">
              {capabilities.map((capability, index) => (
                <li
                  key={capability}
                  className="flex items-center justify-between gap-4 border-b border-b-stroke-4 pb-4"
                >
                  <p className="font-normal text-secondary/60 text-tagline-1">
                    {capability}
                  </p>
                  <FeatureAvailableIcon
                    muted={!planFeatures[activePlan][index]}
                  />
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:grid grid-cols-12 gap-y-8">
            {/* <!--Column 1--> */}
            <div
              data-ns-animate
              data-delay="0.4"
              className="col-span-12 md:col-span-6 xl:col-span-3"
            >
              <div>
                <div className="h-[96px] w-[290px] hidden md:block"></div>
                <div className="space-y-[10px]">
                  <h3 className="text-heading-6">Capability</h3>
                  <ul>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Predictive Execution Signals
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Effort Intelligence Layer
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Unified Visibility
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Automated Follow-Ups
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        AI Understanding of Conversations
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Leadership Dashboards
                      </p>
                    </li>

                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Knowledge Intelligence
                      </p>
                    </li>

                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Action Automation
                      </p>
                    </li>

                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        Multi-Module Alignment
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              data-ns-animate
              data-delay="0.5"
              className="col-span-12 md:col-span-6 xl:col-span-3"
            >
              <div>
                <div className="px-4 relative z-10">
                  <div className="rounded-[20px] relative py-8 px-6 bg-secondary overflow-hidden">
                    <div className="absolute z-20 h-full w-full -top-28 -right-20">
                      <img src="./images/ns-img-496.png" alt="pricing bg" />
                    </div>
                    <div className="relative z-30 space-y-8">
                      <div>
                        <p className="text-tagline-1 text-accent/60 font-medium mb-3">
                          With
                        </p>
                        <h3 className="text-heading-5 font-normal text-accent">
                          Efforti
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="rounded-[20px] flex flex-col space-y-8">
                  <ul>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureAvailableIcon />
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--Column 3--> */}
            <div
              data-ns-animate
              data-delay="0.6"
              className="col-span-12 md:col-span-6 xl:col-span-3"
            >
              <div>
                <div className="px-4">
                  <div className="rounded-[20px] py-8 px-6 bg-background-3  space-y-8">
                    <div>
                      <p className="text-tagline-1 text-secondary/60  font-medium mb-3">
                        Others
                      </p>
                      <h3 className="text-heading-5 font-normal text-secondary ">
                        Productivity Tools
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="rounded-[20px] flex flex-col space-y-8">
                  <ul>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Partial
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Partial
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--column-4 --> */}
            <div
              data-ns-animate
              data-delay="0.7"
              className="col-span-12 md:col-span-6 xl:col-span-3"
            >
              <div>
                <div className="px-4">
                  <div className="rounded-[20px] py-8 px-6 bg-background-3  space-y-8">
                    <div>
                      <p className="text-tagline-1 text-secondary/60  font-medium mb-3">
                        Others
                      </p>
                      <h3 className="text-heading-5 font-normal text-secondary ">
                        Generic AI Assistants
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="rounded-[20px] flex flex-col space-y-8">
                  <ul>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Partial
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      <FeatureNotAvailableIcon />
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

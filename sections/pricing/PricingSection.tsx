"use client";

import { useState } from "react";
import GradientCtaButton from "@/components/GradientCtaButton";
const FeatureAvailableIcon = () => (
  <svg
    width="20"
    height="20"
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="shrink-0"
  >
    <rect width="20" height="20" rx="10" fill="" className="fill-secondary " />
    <path
      d="M9.31661 13.7561L14.7491 8.42144C15.0836 8.0959 15.0836 7.5697 14.7491 7.24416C14.4145 6.91861 13.8736 6.91861 13.539 7.24416L8.7116 11.9901L6.46096 9.78807C6.12636 9.46253 5.58554 9.46253 5.25095 9.78807C4.91635 10.1136 4.91635 10.6398 5.25095 10.9654L8.1066 13.7561C8.27347 13.9184 8.49253 14 8.7116 14C8.93067 14 9.14974 13.9184 9.31661 13.7561Z"
      fill=""
      className="fill-white "
    />
  </svg>
);

const PricingSection = () => {
  const [isYearly, setIsYearly] = useState(false);

  return (
    <>
      {/* <!-- =========================
      Pricing section
      ===========================--> */}
      <section className="relative pt-14 max-[426px]:pt-10 md:pt-16 lg:pt-[70px] xl:pt-[70px] pb-14 md:pb-16 lg:pb-[70px] xl:pb-[70px] bg-background-2  max-sm:overflow-hidden">
        <div className="main-container flex flex-col gap-[70px]">
          <div className="flex flex-col items-center text-center">
            <span
              data-ns-animate
              data-delay="0.1"
              style={{
                background: "#ffffff",
                border: "2px solid #343434",
                fontWeight: "500",
              }}
              className="badge mb-5 max-[426px]:mb-3"
            >
              Our Pricing
            </span>
            <h2
              data-ns-animate
              data-delay="0.2"
              className="max-w-[650px] mx-auto max-[426px]:max-w-[320px]"
            >
              A clear, scalable pricing system built for execution at
              <span className="text-gradient-strong"> every stage.</span>
            </h2>

            {/* <div className="relative z-0">
                        <span
                          data-ns-animate
                          data-delay="0.5"
                          data-direction="up"
                          data-offset="100"
                          data-spring
                          data-duration="2.5"
                          className="absolute z-11 -right-6 -top-2.5 bg-secondary  text-accent  inline-block font-normal capitalize text-tagline-2 px-3.5 py-1.5 shadow-xs rounded-[36px] rotate-[20deg] w-[90px]"
                        >
                          save 40%
                        </span>
                        <label
                          data-ns-animate
                          data-delay="0.3"
                          className="relative inline-flex items-center cursor-pointer z-[10] bg-white  py-6 px-[57px] max-[426px]:px-10 max-[426px]:py-4 rounded-full"
                        >
                          <span className="mr-2.5 text-tagline-1 max-[426px]:text-tagline-2 text-secondary  font-normal">
                            Monthly
                          </span>
                          <input
                            type="checkbox"
                            id="priceCheck"
                            checked={isYearly}
                            onChange={(event) =>
                              setIsYearly(event.target.checked)
                            }
                            className="sr-only peer"
                            aria-label="Toggle between monthly and yearly pricing"
                          />
                          <span className="relative w-13 h-[28px] bg-secondary  rounded-[34px] peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-1/2 after:-translate-y-1/2 after:start-[2px] peer-checked:after:start-[2px] after:bg-accent  after:rounded-full after:h-6 after:w-6 after:transition-all"></span>
                          <span className="ms-2.5 text-tagline-1 max-[426px]:text-tagline-2 text-secondary  font-normal">
                            Yearly
                          </span>
                        </label>
                      </div> */}
          </div>
          <div className="relative">
            <div className="grid grid-cols-1 xl:grid-cols-3 items-center xl:gap-8 gap-y-5 xl:max-w-full max-w-[500px] mx-auto xl:mx-0">
              {/* <!-- Price Card 1 --> */}
              <div
                data-ns-animate
                data-delay="0.4"
                className="bg-background-3  flex-1 p-8 rounded-[20px] max-lg:w-full w-full"
              >
                <h3 className="mb-2 font-normal text-heading-5">Starter</h3>
                <p className="mb-6 max-w-[250px] max-[426px]:text-tagline-2">
                  For small teams adopting ai leadership.
                </p>
                <div
                  className={`price-month mb-7 ${isYearly ? "hidden" : ""}`}
                >
                  <h4 className="text-heading-4 font-normal">Contact Us</h4>
                  <p className="text-secondary">for custom estimate</p>
                </div>
                {/* <div className="price-year mb-7">
                  <h4 className="text-heading-4 font-normal">
                    ₹<span>9999.00</span>
                  </h4>
                  <p className="text-secondary ">Per Year</p>
                </div> */}
                <a
                  href="/contact/book-demo"
                  className="btn btn-md btn-white  hover:btn-secondary  w-full block text-center mb-8 before:content-none first-letter:uppercase"
                >
                  Get started
                </a>
                <ul className="relative list-none space-y-2.5">
                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      Core Leadership Dashboards (Daily Pulse, Effort Map,
                      Blocker Radar)
                    </span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />

                    <span className="text-secondary  font-normal text-tagline-1">
                      Basic AI Automation (Smart Reminders, Summaries)
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />

                    <span className="text-secondary  font-normal text-tagline-1">
                      KnowledgeHub Lite (Docs Sync + Inventory)
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />

                    <span className="text-secondary  font-normal text-tagline-1">
                      Up to 15 users
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />

                    <span className="text-secondary  font-normal text-tagline-1">
                      Standard Support
                    </span>
                  </li>
                </ul>
              </div>
              {/* <!-- Price Card 2 --> */}
              <div
                data-ns-animate
                data-delay="0.5"
                className="p-2.5 w-full rounded-[20px] flex-1 bg-[url('/images/ns-img-26-1.png')] bg-no-repeat bg-center bg-cover max-lg:w-full"
              >
                <div className="bg-white  p-5 sm:p-8 rounded-[12px]">
                  <h3 className="mb-2.5 font-normal text-heading-5">Growth</h3>
                  <p className="mb-6 text-secondary/60  max-w-[250px]">
                    For scaling teams that need predictive control.
                  </p>
                  <div
                    className={`price-month mb-7 ${isYearly ? "hidden" : ""}`}
                  >
                    <h4 className="text-heading-4 font-normal">Contact Us</h4>
                    <p className="text-secondary">for custom estimate</p>
                  </div>
                  {/* <div className="price-year mb-7">
                    <h4 className="text-heading-4 font-normal">
                      ₹<span>24999.00</span>
                    </h4>
                    <p className="text-secondary ">Per Year</p>
                  </div> */}
                  <a
                    href="/contact/book-demo"
                    className="btn btn-md btn-secondary  hover:btn-white-v2 -dark w-full block text-center mb-8 before:content-none first-letter:uppercase"
                  >
                    Get started
                  </a>
                  <ul className="relative list-none space-y-2.5">
                    <li className="flex items-center gap-2.5">
                      <FeatureAvailableIcon />

                      <span className="text-secondary  font-normal text-tagline-1">
                        Full AI Dashboard Suite (Alignment Radar, CFO View,
                        Value Tracker)
                      </span>
                    </li>

                    <li className="flex items-center gap-2.5">
                      <FeatureAvailableIcon />

                      <span className="text-secondary  font-normal text-tagline-1">
                        AI WorkEngine (Gap Analysis, Auto-Follow-Ups,
                        Intelligent Nudges)
                      </span>
                    </li>

                    <li className="flex items-center gap-2.5">
                      <FeatureAvailableIcon />

                      <span className="text-secondary  font-normal text-tagline-1">
                        AI Leadership Layer (Check-In Agents, Response Review)
                      </span>
                    </li>

                    <li className="flex items-center gap-2.5">
                      <FeatureAvailableIcon />

                      <span className="text-secondary  font-normal text-tagline-1">
                        ConversationHub + Manager AI Assistant
                      </span>
                    </li>

                    <li className="flex items-center gap-2.5">
                      <FeatureAvailableIcon />

                      <span className="text-secondary  font-normal text-tagline-1">
                        Team-wide KnowledgeHub + Auto-Extraction
                      </span>
                    </li>

                    <li className="flex items-center gap-2.5">
                      <FeatureAvailableIcon />

                      <span className="text-secondary  font-normal text-tagline-1">
                        Up to 75 users
                      </span>
                    </li>

                    <li className="flex items-center gap-2.5">
                      <FeatureAvailableIcon />

                      <span className="text-secondary  font-normal text-tagline-1">
                        Priority Support
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
              {/* <!-- Price Card 3 --> */}
              <div
                data-ns-animate
                data-delay="0.6"
                className="bg-background-3  flex-1 p-8 rounded-[20px] max-lg:w-full"
              >
                <h3 className="mb-2 font-normal text-heading-5">Enterprise</h3>
                <p className="mb-6 max-w-[250px] text-secondary/60 ">
                  For high-complexity organizations.
                </p>
                  <div
                    className={`price-month mb-7 ${isYearly ? "hidden" : ""}`}
                  >
                  <h4 className="text-heading-4 font-normal">Contact Us</h4>
                  <p className="text-secondary">for custom estimate</p>
                </div>
                <a
                  href="/contact/book-demo"
                  className="btn btn-md btn-white  hover:btn-secondary  w-full block text-center mb-8 before:content-none first-letter:uppercase"
                >
                  Get started
                </a>
                <ul className="relative list-none space-y-2.5">
                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      AccessControl (Org Charts, Role Controls, Admin Console)
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      Premium AI Models
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      Custom Integrations (Jira, Slack, Teams, Google Workspace,
                      etc.)
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      SSO + Advanced Security Controls
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      Dedicated Success Manager
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      Unlimited users
                    </span>
                  </li>

                  <li className="flex items-center gap-2.5">
                    <FeatureAvailableIcon />
                    <span className="text-secondary  font-normal text-tagline-1">
                      24/7 Support
                    </span>
                  </li>
                </ul>
              </div>
            </div>
            <div data-ns-animate data-delay="0.5" className="text-center mt-14">
              <GradientCtaButton
                href="#"
                label="Check Pricing & ROI Calculator"
                className="{=$class}"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PricingSection;

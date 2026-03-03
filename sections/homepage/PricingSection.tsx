"use client";

import { useState } from "react";
import GradientCtaButton from "@/components/GradientCtaButton";

type PricingContent = {
  badge: string;
  heading: string;
  headingEmphasis: string;
  cta: {
    label: string;
    href: string;
  };
  plans: Array<{
    name: string;
    description: string;
    price: string;
    priceNote?: string;
    ctaLabel: string;
    ctaHref: string;
    highlighted?: boolean;
    features: string[];
  }>;
};

const defaultContent: PricingContent = {
  badge: "Our Pricing",
  heading: "Select the pricing plan that best",
  headingEmphasis: "suits your needs.",
  cta: {
    label: "Check Pricing & ROI Calculator",
    href: "#",
  },
  plans: [
    {
      name: "Starter",
      description: "For small teams adopting ai leadership.",
      price: "Contact Us",
      priceNote: "for custom estimate",
      ctaLabel: "Get started",
      ctaHref: "/contact/book-demo",
      features: [
        "Core Leadership Dashboards (Daily Pulse, Effort Map, Blocker Radar)",
        "Basic AI Automation (Smart Reminders, Summaries)",
        "KnowledgeHub Lite (Docs Sync + Inventory)",
        "Up to 15 users",
        "Standard Support",
      ],
    },
    {
      name: "Growth",
      description: "For scaling teams that need predictive control.",
      price: "Contact Us",
      priceNote: "for custom estimate",
      ctaLabel: "Get started",
      ctaHref: "/contact/book-demo",
      highlighted: true,
      features: [
        "Full AI Dashboard Suite (Alignment Radar, CFO View, Value Tracker)",
        "AI WorkEngine (Gap Analysis, Auto-Follow-Ups, Intelligent Nudges)",
        "AI Leadership Layer (Check-In Agents, Response Review)",
        "ConversationHub + Manager AI Assistant",
        "Team-wide KnowledgeHub + Auto-Extraction",
        "Up to 75 users",
        "Priority Support",
      ],
    },
    {
      name: "Enterprise",
      description: "For high-complexity organizations.",
      price: "Contact Us",
      priceNote: "for custom estimate",
      ctaLabel: "Get started",
      ctaHref: "/contact/book-demo",
      features: [
        "AccessControl (Org Charts, Role Controls, Admin Console)",
        "Premium AI Models",
        "Custom Integrations (Jira, Slack, Teams, Google Workspace, etc.)",
        "SSO + Advanced Security Controls",
        "Dedicated Success Manager",
        "Unlimited users",
        "24/7 Support",
      ],
    },
  ],
};

const PricingSection = ({
  content = defaultContent,
}: {
  content?: PricingContent;
}) => {
  const [isYearly, setIsYearly] = useState(false);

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
              {content.badge}
            </span>
            <h2
              data-ns-animate
              data-delay="0.2"
              className="max-w-[650px] mx-auto max-[426px]:max-w-[320px]"
            >
              {content.heading}
              <span className="text-gradient-strong">
                {" "}
                {content.headingEmphasis}
              </span>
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
              {content.plans.map((plan, index) => {
                const delay = (0.4 + index * 0.1).toFixed(1);
                if (plan.highlighted) {
                  return (
                    <div
                      key={`${plan.name}-${index}`}
                      data-ns-animate
                      data-delay={delay}
                      className="p-2.5 w-full rounded-[20px] flex-1 bg-[url('/images/ns-img-26-1.png')] bg-no-repeat bg-center bg-cover max-lg:w-full"
                    >
                      <div className="bg-white  p-5 sm:p-8 rounded-[12px]">
                        <h3 className="mb-2.5 font-normal text-heading-5">
                          {plan.name}
                        </h3>
                        <p className="mb-6 text-secondary/60  max-w-[250px]">
                          {plan.description}
                        </p>
                        <div
                          className={`price-month mb-7 ${isYearly ? "hidden" : ""}`}
                        >
                          <h4 className="text-heading-4 font-normal">
                            {plan.price}
                          </h4>
                          {plan.priceNote ? (
                            <p className="text-secondary">{plan.priceNote}</p>
                          ) : null}
                        </div>
                        <a
                          href={plan.ctaHref}
                          className="btn btn-md btn-secondary  hover:btn-white-v2 -dark w-full block text-center mb-8 before:content-none first-letter:uppercase"
                        >
                          {plan.ctaLabel}
                        </a>
                        <ul className="relative list-none space-y-2.5">
                          {plan.features.map((feature, featureIndex) => (
                            <li
                              key={`${plan.name}-feature-${featureIndex}`}
                              className="flex items-center gap-2.5"
                            >
                              <FeatureAvailableIcon />
                              <span className="text-secondary  font-normal text-tagline-1">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={`${plan.name}-${index}`}
                    data-ns-animate
                    data-delay={delay}
                    className="bg-background-3  flex-1 p-8 rounded-[20px] max-lg:w-full w-full"
                  >
                    <h3 className="mb-2 font-normal text-heading-5">
                      {plan.name}
                    </h3>
                    <p className="mb-6 max-w-[250px] max-[426px]:text-tagline-2">
                      {plan.description}
                    </p>
                    <div
                      className={`price-month mb-7 ${isYearly ? "hidden" : ""}`}
                    >
                      <h4 className="text-heading-4 font-normal">
                        {plan.price}
                      </h4>
                      {plan.priceNote ? (
                        <p className="text-secondary">{plan.priceNote}</p>
                      ) : null}
                    </div>
                    <a
                      href={plan.ctaHref}
                      className="btn btn-md btn-white  hover:btn-secondary  w-full block text-center mb-8 before:content-none first-letter:uppercase"
                    >
                      {plan.ctaLabel}
                    </a>
                    <ul className="relative list-none space-y-2.5">
                      {plan.features.map((feature, featureIndex) => (
                        <li
                          key={`${plan.name}-feature-${featureIndex}`}
                          className="flex items-center gap-2.5"
                        >
                          <FeatureAvailableIcon />
                          <span className="text-secondary  font-normal text-tagline-1">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                );
              })}
            </div>
          </div>
          <div data-ns-animate data-delay="0.5" className="text-center mt-14">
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

export default PricingSection;

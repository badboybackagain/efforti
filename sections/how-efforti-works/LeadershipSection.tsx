"use client";

import { ReactNode, useEffect, useRef, useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

type TabConfig = {
  name: string;
  faqs?: FaqItem[];
  // Optional React content to fully control tab content.
  contentHtml?: ReactNode;
};

type LeadershipSectionProps = {
  tabs?: TabConfig[];
};

const defaultTabs: TabConfig[] = [
  {
    name: "CEO",
    contentHtml: (
      <div className={`relative z-0`}>
        <div className="w-full h-full bg-white absolute -z-10 overflow-hidden rounded-[20px]">
          <figure
            data-ns-animate
            data-delay="0.5"
            data-direction="right"
            data-offset="100"
            data-start="top 10%"
            className={`-z-10 absolute lg:-top-[170%] md:-top-[65%] sm:-top-[75%] select-none -top-[110%] size-[1060px] pointer-events-none ${"-right-[75%] lg:-right-[40%] md:-right-[70%] md:rotate-[60deg] rotate-[10deg]"}`}
          >
            <img src="./images/ns-img-502.png" alt="gradient" />
          </figure>
        </div>
        <div className={`flex flex-col lg:flex-row`}>
          <div
            className={`sm:flex-1/2 lg:py-16 py-10 sm:py-6 md:py-10 sm:px-0 px-6 ${"lg:pl-14 sm:pl-10 sm:text-left"}`}
          >
            <div className="md:max-w-[620px] max-w-[640px] sm:mx-0 mx-auto text-center sm:text-inherit space-y-4">
              <div className="flex items-start gap-3 text-primary">
                <span className="text-[56px] leading-none font-black drop-shadow-sm">
                  “
                </span>
                <p className="text-heading-4 sm:text-heading-3 font-semibold text-secondary  leading-tight">
                  CEO
                </p>
              </div>

              <div className="rounded-2xl border border-red-200 bg-red-50/80  shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-secondary  mb-2 uppercase tracking-[0.14em]">
                  What they see
                </p>
                <p
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 text-secondary/90  leading-relaxed"
                >
                  Executive dashboards, Alignment Radar, Risk signals.
                </p>
              </div>

              <div className="rounded-2xl border border-green-200 bg-green-50/80 shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-green-700 mb-2 uppercase tracking-[0.14em]">
                  Workflow
                </p>
                <ol
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 font-semibold text-secondary  leading-relaxed list-decimal list-inside space-y-2"
                >
                  <li>Open dashboard → see organization-wide clarity</li>
                  <li>Review alignment → spot priority drift</li>
                  <li>Identify early blockers</li>
                  <li>Track outcomes and predictability</li>
                </ol>
              </div>
            </div>
          </div>
          <div className="sm:flex-1/2 lg:pe-[42px] 2xl:pe-[100px]">
            <div className="relative h-full">
              <figure
                data-ns-animate
                data-delay="0.4"
                data-direction="left"
                data-offset="100"
                className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto ${"md:right-0"}`}
              >
                <img
                  src={"/images/peoplevector/ceo.png"}
                  alt="shape"
                  className="w-full h-full"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Leader",
    contentHtml: (
      <div className={`relative z-0`}>
        <div className="w-full h-full bg-white  absolute -z-10 overflow-hidden rounded-[20px]">
          <figure
            data-ns-animate
            data-delay="0.5"
            data-direction="right"
            data-offset="100"
            data-start="top 10%"
            className={`-z-10 absolute lg:-top-[170%] md:-top-[65%] sm:-top-[75%] select-none -top-[110%] size-[1060px] pointer-events-none ${"-right-[75%] lg:-right-[40%] md:-right-[70%] md:rotate-[60deg] rotate-[10deg]"}`}
          >
            <img src="./images/ns-img-502.png" alt="gradient" />
          </figure>
        </div>
        <div className={`flex flex-col lg:flex-row`}>
          <div
            className={`sm:flex-1/2 lg:py-16 py-10 sm:py-6 md:py-10 sm:px-0 px-6 ${"lg:pl-14 sm:pl-10 sm:text-left"}`}
          >
            <div className="md:max-w-[620px] max-w-[640px] sm:mx-0 mx-auto text-center sm:text-inherit space-y-4">
              <div className="flex items-start gap-3 text-primary">
                <span className="text-[56px] leading-none font-black drop-shadow-sm">
                  “
                </span>
                <p className="text-heading-4 sm:text-heading-3 font-semibold text-secondary  leading-tight">
                  Leader
                </p>
              </div>

              <div className="rounded-2xl border border-red-200 bg-red-50/80  shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-secondary  mb-2 uppercase tracking-[0.14em]">
                  What they see
                </p>
                <p
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 text-secondary/90  leading-relaxed"
                >
                  Clarity Radar, Daily Pulse, strategic blockers.
                </p>
              </div>

              <div className="rounded-2xl border border-green-200 bg-green-50/80 shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-green-700  mb-2 uppercase tracking-[0.14em]">
                  Workflow
                </p>
                <ol
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 font-semibold text-secondary leading-relaxed list-decimal list-inside space-y-2"
                >
                  <li>Review execution health</li>
                  <li>Align cross-functional priorities</li>
                  <li>Approve escalations or decisions</li>
                  <li>Track performance against goals</li>
                </ol>
              </div>
            </div>
          </div>
          <div className="sm:flex-1/2 lg:pe-[42px] 2xl:pe-[100px]">
            <div className="relative h-full">
              <figure
                data-ns-animate
                data-delay="0.4"
                data-direction="left"
                data-offset="100"
                className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto ${"md:right-0"}`}
              >
                <img
                  src={"/images/peoplevector/female.png"}
                  alt="shape"
                  className="w-full h-full"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "PM",
    contentHtml: (
      <div className={`relative z-0`}>
        <div className="w-full h-full bg-white absolute -z-10 overflow-hidden rounded-[20px]">
          <figure
            data-ns-animate
            data-delay="0.5"
            data-direction="right"
            data-offset="100"
            data-start="top 10%"
            className={`-z-10 absolute lg:-top-[170%] md:-top-[65%] sm:-top-[75%] select-none -top-[110%] size-[1060px] pointer-events-none ${"-right-[75%] lg:-right-[40%] md:-right-[70%] md:rotate-[60deg] rotate-[10deg]"}`}
          >
            <img src="./images/ns-img-502.png" alt="gradient" />
          </figure>
        </div>
        <div className={`flex flex-col lg:flex-row`}>
          <div
            className={`sm:flex-1/2 lg:py-16 py-10 sm:py-6 md:py-10 sm:px-0 px-6 ${"lg:pl-14 sm:pl-10 sm:text-left"}`}
          >
            <div className="md:max-w-[620px] max-w-[640px] sm:mx-0 mx-auto text-center sm:text-inherit space-y-4">
              <div className="flex items-start gap-3 text-primary">
                <span className="text-[56px] leading-none font-black drop-shadow-sm">
                  “
                </span>
                <p className="text-heading-4 sm:text-heading-3 font-semibold text-secondary  leading-tight">
                  Project Manager
                </p>
              </div>

              <div className="rounded-2xl border border-red-200 bg-red-50/80  shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-secondary  mb-2 uppercase tracking-[0.14em]">
                  What they see
                </p>
                <p
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 text-secondary/90  leading-relaxed"
                >
                  Blocker Radar, Meeting Insights, WorkEngine flows.
                </p>
              </div>

              <div className="rounded-2xl border border-green-200 bg-green-50/80 shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-green-700  mb-2 uppercase tracking-[0.14em]">
                  Workflow
                </p>
                <ol
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 font-semibold text-secondary  leading-relaxed list-decimal list-inside space-y-2"
                >
                  <li>Check blockers → trigger follow-ups</li>
                  <li>Review auto-extracted insights</li>
                  <li>Monitor timelines across teams</li>
                  <li>Use automation for updates and workflow clarity</li>
                </ol>
              </div>
            </div>
          </div>
          <div className="sm:flex-1/2 lg:pe-[42px] 2xl:pe-[100px]">
            <div className="relative h-full">
              <figure
                data-ns-animate
                data-delay="0.4"
                data-direction="left"
                data-offset="100"
                className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto ${"md:right-0"}`}
              >
                <img
                  src={"/images/peoplevector/ceo.png"}
                  alt="shape"
                  className="w-full h-full"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    ),
  },
  {
    name: "Team",
    contentHtml: (
      <div className={`relative z-0`}>
        <div className="w-full h-full bg-white  absolute -z-10 overflow-hidden rounded-[20px]">
          <figure
            data-ns-animate
            data-delay="0.5"
            data-direction="right"
            data-offset="100"
            data-start="top 10%"
            className={`-z-10 absolute lg:-top-[170%] md:-top-[65%] sm:-top-[75%] select-none -top-[110%] size-[1060px] pointer-events-none ${"-right-[75%] lg:-right-[40%] md:-right-[70%] md:rotate-[60deg] rotate-[10deg]"}`}
          >
            <img src="./images/ns-img-502.png" alt="gradient" />
          </figure>
        </div>
        <div className={`flex flex-col lg:flex-row`}>
          <div
            className={`sm:flex-1/2 lg:py-16 py-10 sm:py-6 md:py-10 sm:px-0 px-6 ${"lg:pl-14 sm:pl-10 sm:text-left"}`}
          >
            <div className="md:max-w-[620px] max-w-[640px] sm:mx-0 mx-auto text-center sm:text-inherit space-y-4">
              <div className="flex items-start gap-3 text-primary">
                <span className="text-[56px] leading-none font-black drop-shadow-sm">
                  “
                </span>
                <p className="text-heading-4 sm:text-heading-3 font-semibold text-secondary  leading-tight">
                  Team
                </p>
              </div>

              <div className="rounded-2xl border border-red-200 bg-red-50/80  shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-secondary  mb-2 uppercase tracking-[0.14em]">
                  What they see
                </p>
                <p
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 text-secondary/90  leading-relaxed"
                >
                  Smart follow-ups, summaries, ownership clarity,
                </p>
              </div>

              <div className="rounded-2xl border border-green-200 bg-green-50/80 shadow-sm p-5 sm:p-6 text-left">
                <p className="text-tagline-1 font-semibold text-green-700  mb-2 uppercase tracking-[0.14em]">
                  Workflow
                </p>
                <ol
                  data-ns-animate
                  data-delay="0.1"
                  className="text-body-2 sm:text-body-1 font-semibold text-secondary  leading-relaxed list-decimal list-inside space-y-2"
                >
                  <li>Get clarity from AI summaries</li>
                  <li>Respond to check-ins</li>
                  <li>View workload alignment</li>
                  <li>Reduce friction in daily execution</li>
                </ol>
              </div>
            </div>
          </div>
          <div className="sm:flex-1/2 lg:pe-[42px] 2xl:pe-[100px]">
            <div className="relative h-full">
              <figure
                data-ns-animate
                data-delay="0.4"
                data-direction="left"
                data-offset="100"
                className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto ${"md:right-0"}`}
              >
                <img
                  src={"/images/peoplevector/female.png"}
                  alt="shape"
                  className="w-full h-full"
                />
              </figure>
            </div>
          </div>
        </div>
      </div>
    ),
  },
];

const LeadershipSection = ({ tabs = defaultTabs }: LeadershipSectionProps) => {
  const [activeTab, setActiveTab] = useState(0);
  const [openFaqByTab, setOpenFaqByTab] = useState<
    Record<number, number | null>
  >({});
  const indicatorRef = useRef<HTMLDivElement | null>(null);
  const tabButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    if (activeTab >= tabs.length) {
      setActiveTab(0);
      return;
    }

    const updateIndicator = () => {
      const indicator = indicatorRef.current;
      const activeButton = tabButtonRefs.current[activeTab];
      if (!indicator || !activeButton) return;

      indicator.style.setProperty("--_left", `${activeButton.offsetLeft}px`);
      indicator.style.setProperty("--_width", `${activeButton.offsetWidth}px`);
    };

    updateIndicator();
    window.addEventListener("resize", updateIndicator);
    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeTab, tabs.length]);

  const getOpenIndexForTab = (tabIndex: number) =>
    Object.prototype.hasOwnProperty.call(openFaqByTab, tabIndex)
      ? openFaqByTab[tabIndex]
      : 0;

  const toggleFaqItem = (tabIndex: number, faqIndex: number) => {
    setOpenFaqByTab((prev) => {
      const currentIndex = Object.prototype.hasOwnProperty.call(prev, tabIndex)
        ? prev[tabIndex]
        : 0;
      return {
        ...prev,
        [tabIndex]: currentIndex === faqIndex ? null : faqIndex,
      };
    });
  };

  const renderAccordionItem = (
    faq: FaqItem,
    faqIndex: number,
    tabIndex: number,
  ) => {
    const openIndex = getOpenIndexForTab(tabIndex);
    const isOpen = openIndex === faqIndex;

    return (
      <div
        key={`${faq.question}-${faqIndex}`}
        className={`accordion-item bg-background-1  rounded-[20px] px-8 ${
          isOpen ? "active-accordion" : ""
        }`}
      >
        <button
          type="button"
          aria-expanded={isOpen}
          aria-controls={`leadership-faq-${tabIndex}-${faqIndex}`}
          className="accordion-action flex items-center cursor-pointer justify-between pt-8 pb-8 w-full"
          onClick={() => toggleFaqItem(tabIndex, faqIndex)}
        >
          <span className="flex-1 text-left text-heading-6 font-normal text-secondary ">
            {faq.question}
          </span>
          <span className="sm:ml-auto ml-2.5 block accordion-arrow">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              width="16"
              height="16"
              className={`transition-transform duration-300 ${
                isOpen ? "rotate-180" : ""
              }`}
            >
              <path
                strokeOpacity="0.8"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                d="m19.5 8.25-7.5 7.5-7.5-7.5"
                className="stroke-secondary "
              />
            </svg>
          </span>
        </button>
        <div
          id={`leadership-faq-${tabIndex}-${faqIndex}`}
          className={`accordion-content ${isOpen ? "block" : "hidden"}`}
        >
          <div className="border-t border-t-stroke-2  pt-6 pb-8">
            <p>{faq.answer}</p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section className="relative pt-[70px] pb-14 md:pb-16 lg:pb-[70px] xl:pb-[70px] bg-background-3 max-sm:pt-10 max-sm:pb-10">
      <div className="main-container flex flex-col gap-[40px]">
        <div className="flex flex-col items-center text-center gap-y-4">
          <h2
            data-ns-animate
            data-delay="0.1"
            className="max-w-[750px] mx-auto max-sm:max-w-[320px]"
          >
            Workflows Built for Every
            <span className="text-gradient-strong"> Leadership Layer</span>
          </h2>
        </div>

        <div className="">
          <div
            role="tablist"
            data-ns-animate
            data-delay="0.5"
            className="hidden md:flex tab-bar justify-center items-center border-b border-stroke-2 relative"
          >
            <div
              className="active-tab-bar"
              ref={indicatorRef}
              style={{ left: 0 }}
            />
            {tabs.map((tab, index) => {
              const isActive = index === activeTab;
              return (
                <button
                  key={tab.name}
                  ref={(el) => {
                    tabButtonRefs.current[index] = el;
                  }}
                  type="button"
                  className="py-3 cursor-pointer focus-visible:outline-0 px-10 -mb-px data-[state=selected]:text-secondary text-secondary/60"
                  data-state={isActive ? "selected" : undefined}
                  aria-selected={isActive}
                  aria-controls={`tab-panel-${index}`}
                  id={`tab-${index}`}
                  onClick={() => setActiveTab(index)}
                >
                  <span className="text-tagline-1 font-medium">{tab.name}</span>
                </button>
              );
            })}
          </div>

          <div
            className="tab-mobile flex items-center flex-wrap md:hidden gap-4 justify-center"
            data-mobile-active-bg="#000000"
            data-mobile-active-color="#ffffff"
            data-mobile-active-border="#000000"
            data-mobile-active-scale="1.05"
          >
            {tabs.map((tab, index) => {
              const isActive = index === activeTab;
              return (
                <button
                  key={tab.name}
                  type="button"
                  className="px-3.5 py-2 min-w-16 text-tagline-2 font-medium border border-stroke-2 rounded-full text-secondary/60 /60"
                  data-state={isActive ? "selected" : undefined}
                  aria-selected={isActive}
                  aria-controls={`tab-panel-${index}`}
                  id={`mobile-tab-${index}`}
                  onClick={() => setActiveTab(index)}
                >
                  {tab.name}
                </button>
              );
            })}
          </div>
        </div>

        {tabs.map((tab, tabIndex) => (
          <div
            key={tab.name}
            data-ns-animate
            data-delay="0.6"
            data-instant
            className={`tab-content w-full mx-auto space-y-4 ${
              activeTab === tabIndex ? "" : "hidden"
            }`}
            data-display="block"
            role="tabpanel"
            id={`tab-panel-${tabIndex}`}
            aria-labelledby={`tab-${tabIndex}`}
            aria-hidden={activeTab === tabIndex ? "false" : "true"}
          >
            {tab.contentHtml ? (
              <div className="space-y-4">{tab.contentHtml}</div>
            ) : (
              tab.faqs?.map((faq, faqIndex) =>
                renderAccordionItem(faq, faqIndex, tabIndex),
              )
            )}
          </div>
        ))}

        <div className="hidden md:block absolute w-full h-full top-0 left-0 before:content-[''] before:absolute before:left-[110px] before:z-10 before:w-px before:h-[100%] before:bg-[linear-gradient(180deg,#ECE8FF_0%,#FAF9FC_100%)]  before:top-0 after:content-[''] after:absolute after:right-[110px] after:z-10 after:w-px after:h-[100%] after:bg-[linear-gradient(180deg,#ECE8FF_0%,#FAF9FC_100%)]  after:top-0 -z-10">
          <div className="absolute w-[100%] h-px bg-stroke-1  top-[106px] before:absolute before:content-[''] before:w-2 before:h-2 before:bg-stroke-1  before:left-[106px] before:z-20 before:-top-1 before:ring-8 before:ring-white  before:rotate-45 after:absolute after:content-[''] after:w-2 after:h-2 after:bg-stroke-1  after:ring-8 after:ring-white  after:right-[106px] after:z-20 after:-top-1 after:rotate-[-45deg]"></div>
        </div>
      </div>
    </section>
  );
};

export default LeadershipSection;

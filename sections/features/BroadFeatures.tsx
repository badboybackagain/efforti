"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const BroadFeatures = () => {
  const featurePointers = [
    {
      title: "AI Dashboards",
      description:
        "AI Dashboards give leaders a real-time view of execution across teams and priorities. Efforti reads behavioral and execution signals—not just manual updates—to surface blockers, workload pressure, and alignment gaps.",
      capabilities:
        "Daily Pulse • Effort Map • Blocker Radar • Clarity Radar • Alignment Radar • Value Tracker • CFO Effort View",
      outcome:
        "Leaders instantly see progress, blockers, and where attention is needed",
      edge: "Efforti builds dashboards automatically using live execution signals—not static task data",
      image: "./images/products/1.jpg",
      delay: "0.4",
      path: "/features/ai-dashboard",
      rippleOuter: "bg-[#8b5cf6]/40",
      rippleInner: "bg-[#22d3ee]/45",
    },
    {
      title: "AI Leadership Layer",
      description:
        "Efforti automates check-ins, follow-ups, and structured updates so leaders never chase information again.",
      capabilities:
        "Check-In Agents • Conversation-Based Check-Ins • Smart Follow-Ups • Response Review",
      outcome: "Leaders receive clean, reliable updates without asking.",
      edge: "Competitors offer AI writing assistance. Efforti offers AI that enforces alignment and ensures accountability.",
      image: "./images/products/2.jpg",
      delay: "0.5",
      path: "/features/ai-leadership-layer",
      rippleOuter: "bg-[#f59e0b]/40",
      rippleInner: "bg-[#34d399]/40",
    },
    {
      title: "AI WorkEngine",
      description:
        "Efforti automates repetitive execution tasks—reminders, gap detection, summaries, nudges—to keep work moving without constant supervision.",
      capabilities:
        "Data Understanding • Gap Analysis • Auto Reminders • AI Summaries",
      outcome:
        "Teams stay on track and maintain momentum without managerial follow-up.",
      edge: "Traditional tools track tasks; Efforti accelerates them.",
      image: "./images/products/3.jpg",
      delay: "0.6",
      path: "/features/ai-workengine",
      rippleOuter: "bg-[#f97316]/40",
      rippleInner: "bg-[#38bdf8]/40",
    },
    {
      title: "ConversationHub",
      description:
        "Leaders can ask Efforti anything—risks, blockers, summaries, ownership, workload—and receive instant, accurate answers.",
      capabilities:
        "AI Agent Builder • Chat-to-Insight • Manager Chat • AI Employee Assistant • Suggestion Feed",
      outcome:
        "Leaders make faster decisions without meetings or digging through tools.",
      edge: "Efforti responds using live execution context—not generic text generation.",
      image: "./images/products/4.jpg",
      delay: "0.7",
      path: "/features/ai-conversationhub",
      rippleOuter: "bg-[#6366f1]/40",
      rippleInner: "bg-[#a855f7]/40",
    },
    {
      title: "KnowledgeHub",
      description:
        "Efforti automatically absorbs and updates organizational knowledge across documents, conversations, plans, and goals.",
      capabilities:
        "Document Inventory • Auto Extraction • Continuous Refresh • Communication Sync • Project & Goal Inputs • Onboarding Process",
      outcome:
        "Teams operate from one accurate, continuously updated source of truth.",
      edge: "Notion stores information. Efforti understands it—and connects it directly to execution.",
      image: "./images/products/5.jpg",
      delay: "0.8",
      path: "/features/knowledgehub",
      rippleOuter: "bg-[#06b6d4]/40",
      rippleInner: "bg-[#f472b6]/40",
    },
    {
      title: "AccessControl",
      description:
        "Efforti structures visibility, permissions, and hierarchy so teams operate with clarity and governance.",
      capabilities: "Org Chart Setup • Role Controls • Admin Console",
      outcome: "Everyone sees exactly what they need—no noise, no clutter.",
      edge: "Efforti strikes the balance between transparency and governance, enabling leaders to maintain clear oversight.",
      image: "./images/products/6.jpg",
      delay: "0.9",
      path: "/features/accesscontrol",
      rippleOuter: "bg-[#10b981]/40",
      rippleInner: "bg-[#fbbf24]/40",
    },
  ];

  const [activeFeatureIndex, setActiveFeatureIndex] = useState(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const activeRipple =
    featurePointers[activeFeatureIndex] || featurePointers[0];

  useEffect(() => {
    let ticking = false;

    const updateActiveFromCenter = () => {
      ticking = false;
      if (typeof window === "undefined") return;

      const viewportCenter = window.innerHeight / 2;
      let closestIndex = activeIndexRef.current;
      let closestDistance = Number.POSITIVE_INFINITY;
      let activeDistance = Number.POSITIVE_INFINITY;

      cardRefs.current.forEach((card, idx) => {
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - viewportCenter);
        if (idx === activeIndexRef.current) {
          activeDistance = distance;
        }
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = idx;
        }
      });

      const shouldSwitch =
        closestIndex !== activeIndexRef.current &&
        closestDistance + 24 < activeDistance;

      if (shouldSwitch) {
        activeIndexRef.current = closestIndex;
        setActiveFeatureIndex(closestIndex);
      }
    };

    const handleScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateActiveFromCenter);
      }
    };

    updateActiveFromCenter();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);
  return (
    <>
      <section id="scene" className="pt-[100px] pb-[100px]">
        <div className="main-container">
          <div className="mb-11 lg:mb-9 text-center lg:max-w-[730px] lg:mx-auto">
            <h2 data-ns-animate data-delay="0.2" className="md:mb-3 mb-1">
              Feature
              <span className="text-gradient-strong"> Overview</span>{" "}
            </h2>
            <p
              data-ns-animate
              data-delay="0.3"
              className="lg:max-w-[530px] lg:mx-auto text-secondary"
            >
              This gives leaders a live understanding of what’s happening,
              what’s falling behind, and where their intervention will make the
              biggest impact.
            </p>
          </div>
          <div className="mt-20 md:flex md:gap-10 lg:gap-14 items-center">
            <div className="md:w-[50%] lg:w-[50%] sticky top-[27%] self-start hidden md:block shrink-0 relative">
              <div className="absolute inset-0 -z-10">
                <div
                  className={`absolute w-[360px] h-[360px] rounded-full blur-3xl -left-10 top-[40%] animate-pulse transition-colors duration-500 ${activeRipple.rippleOuter}`}
                />
                <div
                  className={`absolute w-[320px] h-[320px] rounded-full blur-3xl right-6 bottom-[40%] animate-pulse transition-colors duration-500 ${activeRipple.rippleInner}`}
                />
              </div>
              <div className="relative aspect-[16/10] max-h-[520px] w-full mx-auto overflow-hidden rounded-[14px] border border-gray-200 background-3 flex items-center justify-center">
                {featurePointers.map((feature, idx) => (
                  <figure
                    key={feature.title}
                    className={`absolute inset-0 transition-all duration-700 ease-out rounded-[14px] overflow-hidden ${
                      activeFeatureIndex === idx
                        ? "opacity-100 translate-y-0 scale-100"
                        : "opacity-0 translate-y-6 scale-95 pointer-events-none"
                    }`}
                  >
                    <div className="absolute inset-0">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-white/10" />
                      <div className="absolute inset-0 bg-gradient-to-b from-white/5 via-transparent to-black/10" />
                    </div>
                    <img
                      src={feature.image}
                      alt={feature.title}
                      className="w-full h-full object-cover rounded-[14px]"
                    />
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[13px] font-semibold text-white drop-shadow-sm">
                      <span className="inline-flex items-center gap-2 rounded-full bg-black/45 px-3 py-1.5 backdrop-blur-sm">
                        <span className="size-2 rounded-full bg-green-400 shadow-[0_0_0_6px_rgba(74,222,128,0.25)]" />
                        Live UI Preview
                      </span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-white/20 px-3 py-1.5 backdrop-blur-sm">
                        {feature.title}
                      </span>
                    </div>
                  </figure>
                ))}
              </div>
            </div>

            <div className="md:w-[50%] lg:w-[50%] space-y-40 md:pl-2 ml-auto">
              {featurePointers.map((feature, index) => {
                const isActive = activeFeatureIndex === index;
                return (
                  <div
                    key={feature.title + index}
                    data-ns-animate
                    // data-delay={feature.delay}
                    className={`p-7 lg:p-[32px] rounded-3xl border border-gray-200 transition-all duration-300 relative overflow-hidden bg-white/70 backdrop-blur-sm ${
                      isActive
                        ? "border-primary/30 shadow-[0_25px_80px_-45px_rgba(4,82,249,0.75)]"
                        : "border-stroke-1  shadow-[0_16px_50px_-40px_rgba(0,0,0,0.45)]"
                    }`}
                    ref={(el) => {
                      cardRefs.current[index] = el;
                    }}
                    data-index={index}
                  >
                    <div className="absolute inset-0 pointer-events-none">
                      <div
                        className={`absolute w-[180px] h-[180px] blur-3xl rounded-full transition-all duration-500 ${
                          isActive
                            ? "bg-primary/20 right-[-30px] top-[-30px]"
                            : "bg-secondary/5 right-[-80px] top-[-60px]"
                        }`}
                      />
                    </div>
                    <div className="space-y-6">
                      <div className="lg:hidden block">
                        <figure className="w-full rounded-xl overflow-hidden shadow-lg mb-4 bg-background-1  flex items-center justify-center">
                          <img
                            src={feature.image}
                            alt={feature.title}
                            className="w-full h-full object-cover rounded-[16px]"
                          />
                        </figure>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center gap-2">
                          <div className="size-2.5 rounded-full bg-primary/30"></div>
                        </div>
                        <h3 className="text-heading-4">{feature.title}</h3>
                        <p className="max-w-[680px] w-full text-tagline-1 text-secondary/80 /80">
                          {feature.edge}
                        </p>
                      </div>

                      <div className="space-y-2 text-sm text-secondar ">
                        <div className="flex gap-2">
                          <div className="space-y-2">
                            <div className="flex flex-wrap gap-2">
                              {feature.capabilities
                                .split("•")
                                .map((cap) => cap.trim())
                                .filter(Boolean)
                                .map((capability) => (
                                  <span
                                    key={capability}
                                    className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
                                  >
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 24 24"
                                      fill="none"
                                      className="size-3.5"
                                    >
                                      <path
                                        d="M5 13.5L9 17.5L19 7.5"
                                        stroke="currentColor"
                                        strokeWidth="2.2"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                    {capability}
                                  </span>
                                ))}
                            </div>
                          </div>
                        </div>

                        <div
                          data-ns-animate
                          data-delay="0.4"
                          data-direction="left"
                          data-offset="50"
                          data-instant
                          className="w-[90%] md:w-auto"
                        >
                          <div className="mt-3 group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                            <Link
                              href={feature.path}
                              className="py-1.5 inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                            >
                              <span className="text-[13px] capitalize inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                                View {feature.title}
                              </span>

                              <div className="relative overflow-hidden size-4">
                                <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-4 btn-v2-icon">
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

                                <span className="group-hover/btn-v2:translate-x-6 absolute -translate-x-2 transition-all duration-300 ease-in-out size-4 btn-v2-icon">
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
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default BroadFeatures;

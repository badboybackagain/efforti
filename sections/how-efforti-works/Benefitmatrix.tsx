"use client";

import { useState } from "react";

export default function Benefitmatrix() {
  const [activeRole, setActiveRole] = useState<
    "ceo" | "vp" | "manager" | "teams"
  >("ceo");

  const modules = [
    "AI Dashboards",
    "AI Leadership Layer",
    "AI WorkEngine",
    "ConversationHub",
    "KnowledgeHub",
    "AccessControl",
  ];

  const roleBenefits: Record<
    "ceo" | "vp" | "manager" | "teams",
    string[]
  > = {
    ceo: [
      "True visibility into execution reality",
      "No manual chasing",
      "Higher operational efficiency",
      "Context without reading threads",
      "Single source of truth",
      "Governance confidence",
    ],
    vp: [
      "Faster decision cycles",
      "Accountability without micromanagement",
      "Reduced execution drag",
      "Clear alignment signals",
      "Strategic clarity",
      "Secure visibility",
    ],
    manager: [
      "Early risk detection",
      "Less reporting burden",
      "Workflow automation",
      "No missed updates",
      "Faster onboarding",
      "Clean responsibility mapping",
    ],
    teams: [
      "Clear expectations",
      "Predictable coordination",
      "Faster delivery",
      "Better communication clarity",
      "Easy access to information",
      "Less confusion",
    ],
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
              How Each Module Delivers
              <span className="text-gradient-strong"> Value Across Roles</span>
            </h2>
            <p
              data-ns-animate
              data-delay="0.4"
              className="max-w-[610px] mx-auto"
            >
              A clean matrix showing value for CEOs, Leaders, Managers, and
              Teams.
            </p>
          </div>
          <div className="md:hidden">
            <div className="flex flex-wrap justify-center gap-2 rounded-full bg-white/70 p-2">
              <button
                type="button"
                onClick={() => setActiveRole("ceo")}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  activeRole === "ceo"
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary"
                }`}
              >
                CEO/Founder
              </button>
              <button
                type="button"
                onClick={() => setActiveRole("vp")}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  activeRole === "vp"
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary"
                }`}
              >
                VPs & Directors
              </button>
              <button
                type="button"
                onClick={() => setActiveRole("manager")}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  activeRole === "manager"
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary"
                }`}
              >
                Managers
              </button>
              <button
                type="button"
                onClick={() => setActiveRole("teams")}
                className={`px-4 py-2 text-sm rounded-full transition ${
                  activeRole === "teams"
                    ? "bg-secondary text-white"
                    : "bg-white text-secondary"
                }`}
              >
                ICs & Squads
              </button>
            </div>

            <div className="mt-6 rounded-[20px] py-8 px-6 bg-background-4 space-y-4 text-center">
              {activeRole === "ceo" && (
                <>
                  <p className="text-tagline-1 text-secondary/60 font-medium">
                    Executive Lens
                  </p>
                  <h3 className="text-heading-5 font-normal text-secondary">
                    CEO/Founder
                  </h3>
                  <p className="text-secondary/60">
                    Real-time clarity across every workstream.
                  </p>
                </>
              )}
              {activeRole === "vp" && (
                <>
                  <p className="text-tagline-1 text-secondary/60 font-medium">
                    Leadership Layer
                  </p>
                  <h3 className="text-heading-5 font-normal text-secondary">
                    VPs & Directors
                  </h3>
                  <p className="text-secondary/60">
                    Alignment, predictive signals, accountability.
                  </p>
                </>
              )}
              {activeRole === "manager" && (
                <>
                  <p className="text-tagline-1 text-secondary/60 font-medium">
                    Execution Core
                  </p>
                  <h3 className="text-heading-5 font-normal text-secondary">
                    Managers
                  </h3>
                  <p className="text-secondary/60">
                    Automation, blockers, RCA intelligence.
                  </p>
                </>
              )}
              {activeRole === "teams" && (
                <>
                  <p className="text-tagline-1 text-secondary/60 font-medium">
                    Teams
                  </p>
                  <h3 className="text-heading-5 font-normal text-secondary">
                    ICs & Squads
                  </h3>
                  <p className="text-secondary/60">
                    Clear ownership, nudges, collaboration.
                  </p>
                </>
              )}
            </div>

            <ul className="mt-8 space-y-4">
              {modules.map((module, index) => (
                <li
                  key={module}
                  className="flex items-center justify-between gap-4 border-b border-b-stroke-4 pb-4"
                >
                  <p className="font-normal text-secondary/60 text-tagline-1">
                    {module}
                  </p>
                  <span className="text-secondary text-right text-tagline-1">
                    {roleBenefits[activeRole][index]}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden md:grid grid-cols-15 gap-y-8">
            {/* <!--Column 1--> */}
            <div
              data-ns-animate
              data-delay="0.4"
              className="col-span-12 md:col-span-3 xl:col-span-3"
            >
              <div>
                <div className="h-[151px] w-[290px] hidden md:block"></div>
                <div className="space-y-[10px]">
                  <h3 className="text-heading-6 mb-6">Module</h3>
                  <ul>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        AI Dashboards
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        AI Leadership Layer
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        AI WorkEngine
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        ConversationHub
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        KnowledgeHub
                      </p>
                    </li>
                    <li className="h-14 px-0 py-4 border-b border-b-stroke-4 ">
                      <p className="font-normal text-secondary/60  text-tagline-1">
                        AccessControl
                      </p>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            <div
              data-ns-animate
              data-delay="0.5"
              className="col-span-12 md:col-span-3 xl:col-span-3"
            >
              <div>
                <div className="px-4">
                  <div className="rounded-[20px] py-8 px-6 bg-background-4 mb-5 space-y-8">
                    <div>
                      <p className="text-tagline-1 text-secondary/60  font-medium mb-3">
                        Executive Lens
                      </p>
                      <h3 className="text-heading-5 font-normal text-secondary ">
                        CEO/Founder
                      </h3>
                      <p className="text-secondary/60 ">
                        Real-time clarity across every workstream.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[20px] flex flex-col space-y-8">
                  <ul>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      True visibility into execution reality
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      No manual chasing
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Higher operational efficiency
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Context without reading threads
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Single source of truth
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Governance confidence
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* <!--Column 3--> */}
            <div
              data-ns-animate
              data-delay="0.6"
              className="col-span-12 md:col-span-3 xl:col-span-3"
            >
              <div>
                <div className="px-4">
                  <div className="rounded-[20px] py-8 px-6 bg-background-4 mb-5 space-y-8">
                    <div>
                      <p className="text-tagline-1 text-secondary/60 font-medium mb-3">
                        Leadership Layer
                      </p>
                      <h3 className="text-heading-5 font-normal text-secondary ">
                        VPs & Directors
                      </h3>
                      <p className="text-secondary/60 ">
                        Alignment, predictive signals, accountability.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="rounded-[20px] flex flex-col space-y-8">
                  <ul>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Faster decision cycles
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Accountability without micromanagement
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Reduced execution drag
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Clear alignment signals
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Strategic clarity
                    </li>

                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Secure visibility
                    </li>
                  </ul>
                  {/* <div className="btn btn-primary hover:btn-white-dark  text-center btn-md w-fit mx-auto">
                    <a href="./pos-system-contact.html">
                      {" "}
                      <span>Get started </span>{" "}
                    </a>
                  </div> */}
                </div>
              </div>
            </div>
            {/* <!--column-4 --> */}
            <div
              data-ns-animate
              data-delay="0.7"
              className="col-span-12 md:col-span-3 xl:col-span-3"
            >
              <div>
                <div className="px-4">
                  <div className="rounded-[20px] py-8 px-6 bg-background-4 mb-5 space-y-8">
                    <div>
                      <p className="text-tagline-1 text-secondary/60  font-medium mb-3">
                        Execution Core
                      </p>
                      <h3 className="text-heading-5 font-normal text-secondary ">
                        Managers
                      </h3>
                      <p className="text-secondary/60 ">
                        Automation, blockers, RCA intelligence.
                      </p>
                    </div>
                    {/* <a
                      href="./pos-system-contact.html"
                      className="btn  hover:btn-primary btn-white btn-md w-full before:content-none first-letter:uppercase"
                    >
                      Get started
                    </a> */}
                  </div>
                </div>
                <div className="rounded-[20px] flex flex-col space-y-8">
                  <ul>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Early risk detection
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Less reporting burden
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Workflow automation
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      No missed updates
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Faster onboarding
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Clean responsibility mapping
                    </li>
                  </ul>
                  {/* <div className="btn btn-primary hover:btn-white-dark  btn-md w-fit mx-auto">
                    <a href="./pos-system-contact.html">
                      {" "}
                      <span>Get started </span>{" "}
                    </a>
                  </div> */}
                </div>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="0.7"
              className="col-span-12 md:col-span-3 xl:col-span-3"
            >
              <div>
                <div className="px-4">
                  <div className="rounded-[20px] py-8 px-6 bg-background-4 mb-5 space-y-8">
                    <div>
                      <p className="text-tagline-1 text-secondary/60  font-medium mb-3">
                        Teams
                      </p>
                      <h3 className="text-heading-5 font-normal text-secondary ">
                        ICs & Squads
                      </h3>
                      <p className="text-secondary/60 ">
                        Clear ownership, nudges, collaboration.
                      </p>
                    </div>
                    {/* <a
                      href="./pos-system-contact.html"
                      className="btn  hover:btn-primary btn-white btn-md w-full before:content-none first-letter:uppercase"
                    >
                      Get started
                    </a> */}
                  </div>
                </div>
                <div className="rounded-[20px] flex flex-col space-y-8">
                  <ul>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Clear expectations
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Predictable coordination
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Faster delivery
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Better communication clarity
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Easy access to information
                    </li>
                    <li className="h-14 px-6 py-4 text-center border-b border-b-stroke-4  flex items-center justify-center">
                      Less confusion
                    </li>
                  </ul>
                  {/* <div className="btn btn-primary hover:btn-white-dark  btn-md w-fit mx-auto">
                    <a href="./pos-system-contact.html">
                      {" "}
                      <span>Get started </span>{" "}
                    </a>
                  </div> */}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

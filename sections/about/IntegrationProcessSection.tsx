export function IntegrationProcessSection() {
  return (
    <section className="pb-24 pt-14 md:pb-36 md:pt-16 lg:pb-44 lg:pt-[88px] xl:pb-[200px] xl:pt-[100px] bg-background-1 ">
      <div className="main-container space-y-14 md:space-y-[70px]">
        <div className="space-y-5 text-center max-w-[540px] mx-auto">
          <span
            data-ns-animate
            data-delay="0.2"
            className="badge capitalize"
            style={{
              background: "#ffffff",
              border: "2px solid #343434",
              fontWeight: "500",
            }}
          >
            Our Mission
          </span>
          <h2 data-ns-animate data-delay="0.3">
            Bring predictive clarity to every leader and{" "}
            <span className="text-gradient-strong">every team.</span>
          </h2>

          <div data-ns-animate data-delay="0.5">
            <p className="">
              Efforti’s mission is to eliminate operational drag, surface hidden
              blockers early, and make execution measurable through AI-driven
              intelligence.
            </p>
          </div>
        </div>

        <div className="grid gap-8 grid-cols-12 justify-center">
          <article
            data-ns-animate
            data-delay="0.3"
            className="space-y-8 p-8 col-span-12 md:col-span-6 rounded-[20px] shadow-7 lg:col-span-4 "
          >
            <div className="flex items-center justify-between">
              {/* <span className="text-tagline-2 "></span> */}
              <img
                className="w-10"
                src="/svg/predictive/alignment.svg"
                alt="capture"
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-heading-5">Alignment at Scale</h3>
              <p className="max-w-[344px]">
                Ensure every team, role, and function stays coordinated without
                micromanagement.
              </p>
            </div>
          </article>

          <article
            data-ns-animate
            data-delay="0.4"
            className="space-y-8 p-8 col-span-12 md:col-span-6 rounded-[20px] shadow-7 lg:col-span-4 "
          >
            <div className="flex items-center justify-between">
              {/* <span className="text-tagline-2 ">Step 2</span> */}
              <img
                className="w-10"
                src="/svg/predictive/capability.svg"
                alt="capture"
              />
            </div>
            <div className="space-y-3">
              <h3 className="text-heading-5">Foresight as a Capability</h3>
              <p className="max-w-[344px]">
                Equip leaders with early warning signals, predictive insights,
                and decision clarity.
              </p>
            </div>
          </article>

          <article
            data-ns-animate
            data-delay="0.5"
            className="space-y-8 p-8 col-span-12 md:col-span-6 rounded-[20px] shadow-7 lg:col-span-4 "
          >
            <div className="flex items-center justify-between">
              {/* <span className="text-tagline-2 ">Step 3</span> */}
              <img
                className="w-10"
                src="/svg/predictive/ai.svg"
                alt="capture"
              />
            </div>
            <div className="space-y-3 col-span-4">
              <h3 className="text-heading-5">AI That Drives Action</h3>
              <p className="max-w-[344px]">
                Move beyond content-generation AI to AI that follows up,
                analyzes, assists, and orchestrates the execution engine.
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

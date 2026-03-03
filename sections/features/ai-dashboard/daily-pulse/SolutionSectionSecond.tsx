type SolutionSectionSecondProps = {
  howWorks?: string[];
};

export default function SolutionSectionSecond({
  howWorks = [],
}: SolutionSectionSecondProps) {
  return (
    //         <!-- =========================
    // Get started section
    // ===========================-->
    <>
      <section className="pt-10 bg-secondary bg-[url('/images/ns-img-527.png')] bg-no-repeat bg-center bg-cover relative z-0">
        <div className="main-container relative z-30">
          <div className="space-y-5 text-center mb-10 md:mb-[70px]">
            {/* <span
              data-ns-animate
              data-delay="0.2"
              className="badge badge-blur text-ns-green"
            >
              SOLUTION
            </span> */}
            <div className="space-y-3">
              <h2
                data-ns-animate
                data-delay="0.3"
                className="text-background-4 md:max-w-full max-w-[450px] mx-auto"
              >
                How it Works
              </h2>
              <p
                data-ns-animate
                data-delay="0.4"
                className="lg:max-w-[598px] max-w-[450px] mx-auto text-white"
              >
                Daily Pulse collects signals from conversations, tasks, updates,
                and interactions. Efforti’s intelligence layer interprets these
                signals and transforms them into a simple, leadership-ready
                summary that highlights:
              </p>
            </div>
          </div>
          <div className="grid grid-cols-12 lg:gap-8 md:gap-6 gap-y-6 items-stretch justify-center">
            <div className="col-span-12  flex">
              <div
                data-ns-animate
                data-delay="0.1"
                className="cards-marquee-container"
              >
                <div className="flex items-center justify-center gap-8 mb-14 pr-8 w-max shrink-0">
                  {howWorks.map((data, index) => (
                    <div
                      data-ns-animate
                      key={`${data}-${index}`}
                      data-delay="0.5"
                      className="marquee-card w-full h-full flex flex-col p-3 rounded-[50px] bg-black/40 md:space-y-8 sm:space-y-6 space-y-4"
                    >
                      <div
                        data-ns-animate
                        data-delay="0.5"
                        className="relative z-10 flex w-full h-full p-4 rounded-[50px] bg-black/60 ring-1 ring-white/10 md:space-y-8 sm:space-y-6 space-y-4"
                      >
                        <h6 className="lg:text-heading-7 text-heading-5 text-white ">
                          {data}
                        </h6>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>{" "}
      </section>
    </>
  );
}

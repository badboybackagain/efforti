import Image from "next/image";

const LeaderShipProblem = () => {
  const differentPointers = [
    {
      delay: 0.4,
      title: (
        <>
          Invisible effort — teams are working hard, but leaders can’t see where
          time is actually going.
        </>
      ),
    },
    {
      delay: 0.5,
      title: (
        <>
          Misaligned priorities — cross-functional work drifts without a shared
          source of truth.
        </>
      ),
    },
    {
      delay: 0.6,
      title: (
        <>
          Blockers discovered late — delays appear only when it’s too late to
          fix them.
        </>
      ),
    },
    {
      delay: 0.7,
      title: (
        <>
          Manual follow-ups everywhere — constant chasing steals time from
          strategy.
        </>
      ),
    },
    {
      delay: 0.8,
      title: (
        <>
          Updates scattered across tools — no unified picture of progress or
          risk.
        </>
      ),
    },
  ];
  return (
    //     <!-- =========================
    // Why Choose Us section
    // ===========================-->

    <section className="xl:py-[100px] lg:py-[90px] md:py-20 py-16 overflow-hidden bg-background-3 mb-20">
      <div className="main-container">
        <div className="grid grid-cols-12 lp:gap-[100px] xl:gap-20 lg:gap-14 lg:gap-y-0 gap-y-8 md:gap-y-14 items-center">
          <div className="col-span-12 lp:col-span-5 max-lg:order-0 lg:col-span-6">
            <div className="space-y-8">
              <div className="space-y-5">
                <span
                  data-ns-animate
                  data-delay="0.1"
                  className="badge"
                  style={{
                    background: "#ffffff",
                    border: "2px solid #343434",
                    fontWeight: "500",
                  }}
                >
                  Why Efforti?
                </span>
                <div className="space-y-3">
                  <h2
                    data-ns-animate
                    data-delay="0.2"
                    className="max-w-[521px]"
                  >
                    Execution breaks when leaders can’t see the truth
                    <span className="text-gradient-strong">
                      {" "}
                      beneath work.
                    </span>{" "}
                  </h2>
                </div>
              </div>
              <div>
                <ul className="space-y-2">
                  {differentPointers.map((data, index) => (
                    <li
                      key={index}
                      data-ns-animate
                      data-delay={data.delay}
                      className="p-2 flex items-start gap-4"
                    >
                      <img
                        className="size-5"
                        src="/svg/extras/cross.svg"
                        alt="cross"
                      />

                      <span className="text-tagline-1 text-secondary ">
                        {data.title}
                      </span>
                    </li>
                  ))}
                  {/* <li
                    data-ns-animate
                    data-delay="0.5"
                    className="p-2 flex items-center gap-4"
                  >
                    <span className="ns-shape-9 text-[36px] text-secondary ">
                      {" "}
                    </span>
                    <span className="text-tagline-1 font-medium text-secondary ">
                      Designed to be both scalable and secure.
                    </span>
                  </li>
                  <li
                    data-ns-animate
                    data-delay="0.6"
                    className="p-2 flex items-center gap-4"
                  >
                    <span className="ns-shape-12 text-[36px] text-secondary ">
                      {" "}
                    </span>
                    <span className="text-tagline-1 font-medium text-secondary ">
                      Feature powered by artificial intelligence.
                    </span>
                  </li>
                  <li
                    data-ns-animate
                    data-delay="0.7"
                    className="p-2 flex items-center gap-4"
                  >
                    <span className="ns-shape-21 text-[36px] text-secondary ">
                      {" "}
                    </span>
                    <span className="text-tagline-1 font-medium text-secondary ">
                      It offers both scalability and robust security.
                    </span>
                  </li> */}
                </ul>
              </div>
            </div>
          </div>
          <div className="col-span-12 lp:col-span-7 max-lg:order-1 lg:col-span-6">
            <div className="max-w-[704px] lg:mx-0 mx-auto">
              {/* <!-- feature img 2  --> */}
              <div className="relative w-full xl:max-w-[504px] sm:max-w-[400px] max-w-[300px] lg:mx-0 mx-auto">
                {/* <!-- feature img 1  --> */}
                <Image
                  data-ns-animate
                  data-delay="0.1"
                  data-offset="100"
                  src="/images/how-efforti-different-3.png"
                  width={1000}
                  height={1000}
                  alt="features"
                  className="w-full h-full object-cover "
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LeaderShipProblem;

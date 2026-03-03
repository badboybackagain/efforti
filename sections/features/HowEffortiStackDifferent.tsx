import Image from "next/image";

const HowEffortiStackDifferent = () => {
  const differentPointers = [
    {
      delay: 0.4,
      title: (
        <>
          AI that enforces progress—not AI that writes content: Efforti moves
          work forward instead of generating text.
        </>
      ),
    },
    {
      delay: 0.5,
      title: (
        <>
          Built for leaders, not task owners: It centers alignment,
          accountability, and execution flow.
        </>
      ),
    },
    {
      delay: 0.6,
      title: (
        <>
          Predictive and prescriptive intelligence: It identifies early risk
          signals and suggests fixes before delays form.
        </>
      ),
    },
    {
      delay: 0.7,
      title: (
        <>
          Effort Intelligence: Efforti uncovers real effort, alignment, and
          foresight—the missing layer in traditional project management.
        </>
      ),
    },
  ];
  return (
    //     <!-- =========================
    // Why Choose Us section
    // ===========================-->

    <section className="xl:py-[100px] lg:py-[90px] md:py-20 py-16 overflow-hidden">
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
                    Why{" "}
                    <span className="text-gradient-strong">
                      Efforti’s Feature
                    </span>{" "}
                    Stack Is Different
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
                      <div className="w-3 h-3" style={{ marginTop: "3px" }}>
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 18 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            width="18"
                            height="18"
                            rx="9"
                            fill=""
                            className="fill-secondary "
                          />
                          <path
                            d="M8.31661 12.7561L13.7491 7.42144C14.0836 7.0959 14.0836 6.5697 13.7491 6.24416C13.4145 5.91861 12.8736 5.91861 12.539 6.24416L7.7116 10.9901L5.46096 8.78807C5.12636 8.46253 4.58554 8.46253 4.25095 8.78807C3.91635 9.11362 3.91635 9.63982 4.25095 9.96536L7.1066 12.7561C7.27347 12.9184 7.49253 13 7.7116 13C7.93067 13 8.14974 12.9184 8.31661 12.7561Z"
                            fill=""
                            className="fill-white "
                          />
                        </svg>
                      </div>{" "}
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

export default HowEffortiStackDifferent;

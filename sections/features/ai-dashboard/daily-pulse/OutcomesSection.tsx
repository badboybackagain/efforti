"use client";
import { useEffect, useMemo, useRef, useState } from "react";

export type OutcomePointer = {
  text: string;
  delay?: number;
};

export type StatPointer = {
  text: string;
  value: number;
  delay?: number;
  suffix?: string;
};

export type OutcomesSectionProps = {
  outcomesPointers: OutcomePointer[];
  statPointers: StatPointer[];
  outcomesTitle?: string;
};

const OutcomesSection = ({
  outcomesPointers,
  statPointers,
  outcomesTitle,
}: OutcomesSectionProps) => {
  const cornerCutouts = useMemo(
    () => [
      "bottom-[-26px] right-[-26px]",
      "bottom-[-26px] left-[-26px]",
      "top-[-26px] right-[-26px]",
      "top-[-26px] left-[-26px]",
    ],
    [],
  );

  const statsRef = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);

  const [displayValues, setDisplayValues] = useState<number[]>(() =>
    statPointers.map(() => 0),
  );

  useEffect(() => {
    setDisplayValues(statPointers.map(() => 0));
    hasAnimated.current = false;
    // setActiveRipple(0);
  }, [statPointers]);

  useEffect(() => {
    const targets = statPointers.map((item) => item.value);

    const animateValues = () => {
      const duration = 1200;
      const start = performance.now();

      const step = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const next = targets.map((val) => Math.floor(val * progress));
        setDisplayValues(next);

        if (progress < 1) {
          requestAnimationFrame(step);
        } else {
          setDisplayValues(targets);
        }
      };

      requestAnimationFrame(step);
    };

    const node = statsRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated.current) {
            hasAnimated.current = true;
            animateValues();
            observer.disconnect();
          }
        });
      },
      { threshold: 0.3 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [setDisplayValues, statPointers]);

  const hubIcons = [
    {
      delay: 0.3,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/clock-up-arrow.svg"
          alt="meeting"
        />
      ),
      position: "top-0 left-0 -translate-x-4 -translate-y-4",
    },
    {
      delay: 0.4,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/snail.svg"
          alt="meeting"
        />
      ),
      position: "top-0 right-0 translate-x-14 -translate-y-14",
    },
    {
      delay: 0.5,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/shipping-fast.svg"
          alt="meeting"
        />
      ),
      position: "bottom-0 left-0 -translate-x-4 -translate-y-6",
    },
    {
      delay: 0.5,
      arrow: (
        <img
          className="size-5"
          src="/images/icons/micromanagement/department.svg"
          alt="meeting"
        />
      ),
      position: "bottom-0 right-0 translate-x-15 -translate-y-16",
    },
  ];
  return (
    <>
      {/* <!-- =========================
      Outcomessection
      ===========================--> */}
      <section className="relative py-14 max-[426px]:py-10 md:py-16 lg:py-[88px] xl:py-[100px] bg-white  overflow-hidden">
        <div className="main-container">
          <div className="flex items-center flex-wrap lg:flex-nowrap gap-8 lg:gap-4 xl:gap-8">
            <div className="w-full lg:w-2/5">
              <div className="mb-8 max-[426px]:mb-5 space-y-5 text-center sm:text-left max-[426px]:text-left">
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
                  Outcomes
                </span>
                <h2 data-ns-animate data-delay="0.2">
                  What <br className="hidden lg:block" />
                  <span className="text-gradient-strong">
                    {outcomesTitle ?? "Daily Pulse"} Delivers
                  </span>
                </h2>
              </div>

              <ul className="list-none space-y-4 mb-14 max-[426px]:mb-10">
                {outcomesPointers.map((data, index) => (
                  <li
                    key={index}
                    data-ns-animate
                    data-delay={data.delay}
                    className="flex items-center gap-2"
                  >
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

                    <span className="text-secondary ">{data.text}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* put stat pointers Ui here */}

            <div
              className="relative  overflow-hidden w-full lg:w-3/5 rounded-[20px]  p-5 md:p-8 xl:p-[50px] max-[426px]:rounded-2xl"
              ref={statsRef}
            >
              <div
                className="relative grid grid-cols-1 sm:grid-cols-2 gap-4 lg:gap-6"
                ref={statsRef}
              >
                {statPointers.map((data, index) => {
                  return (
                    <div
                      key={index}
                      data-ns-animate
                      data-delay={data.delay}
                      className="relative bg-[#f4f5f8] p-8 md:p-10 rounded-[28px] w-full  flex flex-col items-center justify-center text-center gap-2 min-h-[190px] overflow-hidden"
                    >
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute ${cornerCutouts[index]} h-20 w-20 rounded-[20px] bg-white border border-[#f4f5f8] shadow-[0_0_0_16px_#f4f5f8]`}
                      />
                      <h3 className="text-[40px] font-semibold text-secondary leading-none">
                        {displayValues[index] ?? data.value}
                        {data.suffix ?? "+"}
                      </h3>
                      <p className="text-tagline-2 uppercase tracking-[0.08em] text-secondary/70">
                        {data.text}
                      </p>
                    </div>
                  );
                })}

                <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden sm:block">
                  <div className="relative h-20 w-20">
                    {hubIcons.map((item, idx) => {
                      return (
                        <div key={idx} data-ns-animate data-delay={item.delay}>
                          <span
                            className={`absolute ${item.position} h-10 w-10 rounded-full border border-stroke-3 bg-white flex items-center justify-center text-secondary text-xs shadow-sm relative overflow-hidden`}
                          >
                            <span className="relative z-10">{item.arrow}</span>
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
export default OutcomesSection;

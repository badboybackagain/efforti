"use client";
import { ReactNode, useEffect, useMemo, useRef, useState } from "react";

type StatPointer = {
  delay: number;
  text: string;
  value: number;
  suffix?: string;
};

type HubIcon = {
  delay: number;
  arrow: ReactNode;
  position: string;
};

const defaultStatPointers: StatPointer[] = [
  {
    delay: 0.3,
    text: "Managerial time saved",
    value: 30,
  },
  {
    delay: 0.3,
    text: "Reduction in execution delays",
    value: 25,
  },
  {
    delay: 0.3,
    text: "Faster Delivery Cycles",
    value: 40,
  },
  {
    delay: 0.3,
    text: "Higher cross-team alignment",
    value: 20,
  },
];

const defaultHubIcons: HubIcon[] = [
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

export default function DashboardSection({
  statPointers = defaultStatPointers,
  hubIcons = defaultHubIcons,
  description,
  heading,
  gradientHeading,
}: {
  statPointers?: StatPointer[];
  hubIcons?: HubIcon[];
  description: string;
  heading: string;
  gradientHeading: string;
}) {
  const cornerCutouts = useMemo(
    () => [
      "bottom-[-26px] right-[-26px]",
      "bottom-[-26px] left-[-26px]",
      "top-[-26px] right-[-26px]",
      "top-[-26px] left-[-26px]",
    ],
    []
  );

  const statsRef = useRef<HTMLDivElement | null>(null);
  const hasAnimated = useRef(false);
  const [displayValues, setDisplayValues] = useState<number[]>(() =>
    statPointers.map(() => 0)
  );
  const [activeRipple, setActiveRipple] = useState(0);

  useEffect(() => {
    setDisplayValues(statPointers.map(() => 0));
    hasAnimated.current = false;
    setActiveRipple(0);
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
      { threshold: 0.3 }
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
    };
  }, [setDisplayValues, statPointers]);

  useEffect(() => {
    if (statPointers.length === 0) return;
    const id = setInterval(() => {
      setActiveRipple((prev) => (prev + 1) % statPointers.length);
    }, 5000);
    return () => clearInterval(id);
  }, [statPointers]);

  return (
    <section className="xl:py-[100px] lg:py-[90px] md:py-20 py-16 overflow-hidden">
      <div className="main-container">
        <div className="flex items-center flex-wrap lg:flex-nowrap gap-8 lg:gap-4 xl:gap-8">
          <div className="col-span-12 lg:col-span-6">
            <div className="lg:text-left text-center">
              <div className="space-y-3">
                <h2
                  data-ns-animate
                  data-delay="0.1"
                  className="max-w-[587px] mx-auto lg:mx-0"
                >
                  {heading}
                  <span className="text-gradient-strong">
                    {" "}
                    {gradientHeading}
                  </span>
                </h2>
                <p
                  data-ns-animate
                  data-delay="0.2"
                  className="xl:max-w-full max-w-[500px] mx-auto lg:mx-0"
                >
                  {description}
                </p>

                <div className="flex md:flex-row flex-col gap-y-3 md:gap-y-0 items-center justify-start gap-x-4">
                  <div
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="50"
                    data-instant
                    className="w-[90%] md:w-auto mt-8"
                  >
                    <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                      <a
                        href="/contact"
                        className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                      >
                        <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                          Talk to us
                        </span>

                        <div className="relative overflow-hidden size-6">
                          {/* <!-- one  --> */}
                          <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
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

                          {/* <!-- two  --> */}
                          <span className="group-hover/btn-v2:translate-x-6 absolute -translate-x-2 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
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
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div
            className="relative  overflow-hidden w-full lg:w-3/5 rounded-[20px] md:p-8 xl:p-[50px] max-[426px]:rounded-2xl"
            ref={statsRef}
          >
            <div
              className="relative grid grid-cols-2 sm:grid-cols-2 gap-2 md:gap-4 lg:gap-6"
              ref={statsRef}
            >
              {statPointers.map((data, index) => {
                return (
                  <div
                    key={index}
                    data-ns-animate
                    data-delay={data.delay}
                    className="relative bg-[#f4f5f8] p-0 md:p-10 rounded-[28px] w-full  flex flex-col items-center justify-center text-center gap-2 min-h-[150px] md:min-h-[190px] overflow-hidden"
                  >
                    <span
                      aria-hidden="true"
                      className={`pointer-events-none absolute ${cornerCutouts[index]} hidden md:block h-20 w-20 rounded-[20px] bg-white border border-[#f4f5f8] shadow-[0_0_0_16px_#f4f5f8]`}
                    />
                    <h3 className="text-[32px] md:text-[40px] font-medium md:font-semibold text-secondary leading-none">
                      {displayValues[index] ?? data.value}
                      {data.suffix ?? "+"}
                    </h3>
                    <p className="text-[13px] md:text-tagline-2 uppercase tracking-[0.08em] text-secondary/70">
                      {data.text}
                    </p>
                  </div>
                );
              })}

              <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden sm:block">
                <div className="relative h-20 w-20">
                  {hubIcons.map((item, idx) => {
                    const isActive = idx === activeRipple;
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
  );
}

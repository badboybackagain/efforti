import Image from "next/image";
import ReportDownloadModal from "@/components/whitepapers/leadership-2026-execution-visibility/ReportDownloadModal";

export default function Home() {
  return (
    <>
      <section className="pt-[85px] pb-[7px] overflow-hidden">
        <div className="max-w-[1365px] mx-auto">
          <div className="relative">
            {/* <!-- hero bg  --> */}

            <figure className="absolute animate-pulse -z-10 max-w-[1365px] -top-5 left-[50%] translate-x-[-50%] w-full h-full overflow-hidden">
              <Image
                src="/images/ns-img-187.svg"
                alt="Decorative background pattern"
                className="size-full object-cover"
                width={1000}
                height={1000}
                sizes="100vw"
              />
            </figure>

            <div className="main-container">
              <div className="flex items-start gap-12 xl:gap-0 flex-col lg:flex-row justify-between pt-4 lg:pt-[100px] pb-8 md:pb-[130px]">
                {/* <!-- hero content  --> */}
                <div className="lg:basis-[45%] lg:max-w-none w-full space-y-7 lg:space-y-14 text-center md:text-left">
                  {/* <!-- heading text  --> */}
                  <div className="mb-8 mt-10 md:mt-20">
                    <h2
                      data-ns-animate
                      data-delay="0.2"
                      className="text-heading-2 mb-3"
                    >
                      Leadership{" "}
                      <span className="text-gradient-strong">2026</span>
                    </h2>
                    <p
                      data-ns-animate
                      data-delay="0.25"
                      className="text-heading-5 font-medium text-secondary"
                    >
                      Why Execution Visibility Is the New Leadership Advantage
                    </p>
                    <p data-ns-animate data-delay="0.3" className="mt-4">
                      A data-backed leadership whitepaper revealing where
                      execution breaks down, why follow-ups are increasing, and
                      how AI is reshaping decision clarity in 2026.
                    </p>
                  </div>
                  {/* <!-- heading btn  --> */}
                  <div
                    data-ns-animate
                    data-delay="0.1"
                    className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out mb-3"
                  >
                    <button
                      type="button"
                      data-report-download
                      aria-haspopup="dialog"
                      className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                    >
                      <span className="capitalize inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                        Download the whitepaper
                      </span>

                      <div className="relative overflow-hidden size-6">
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
                    </button>
                  </div>
                  <p
                    data-ns-animate
                    data-delay="0.4"
                    className="text-secondary/80 text-sm md:text-base"
                  >
                    Based on insights from 300+ leaders across industries.
                  </p>
                </div>

                <div
                  className="relative lg:basis-[55%] w-full flex justify-center lg:justify-end"
                  aria-hidden="true"
                >
                  {/* <!-- main img  --> */}
                  <figure
                    data-ns-animate
                    data-delay="0.6"
                    className="p-2.5 bg-white rounded-xl max-w-[900px] md:max-w-[680px] lg:max-w-[760px] xl:max-w-[820px] 2xl:max-w-[860px] w-full relative"
                  >
                    <Image
                      width={720}
                      height={720}
                      src="/whitepaper/leadership-2026/1.png"
                      alt="Leadership 2026 whitepaper preview"
                      className="rounded-xl"
                      sizes="(max-width: 1024px) 90vw, 820px"
                      priority
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        data-ns-animate
        data-delay="0.4"
        className="relative py-10 bg-background-3  overflow-hidden"
      >
        <div className="main-container">
          <div className="p-1 flex bg-background-3 gap-x-6 rounded-4xl lg:flex-row flex-col-reverse">
            <figure className="rounded-[28px] overflow-hidden lg:max-w-[913px] w-full lg:min-h-[490px] min-h-[300px]">
              <Image
                width={1000}
                height={1000}
                src="/whitepaper/leadership-2026/2.png"
                alt="Execution visibility dashboard"
                className="w-full h-full object-contain lg:min-h-[490px] min-h-[300px]"
                sizes="(max-width: 1024px) 100vw, 70vw"
              />
            </figure>

            <div className="lg:max-w-[560px] w-full md:p-6 md:ml-8 md:mt-10">
              <div className="space-y-5 mb-8">
                <h2
                  data-ns-animate
                  data-delay="0.2"
                  className="text-heading-2 mb-3"
                >
                  What This Whitepaper
                  <span className="text-gradient-strong">Examines</span>
                </h2>
                <p className="text-secondary/80">
                  This 20-page whitepaper examines how leadership is evolving in
                  2026 and why execution visibility is becoming a critical
                  capability.
                </p>
              </div>
              <div>
                <h3 className="text-heading-5 font-medium">
                  Inside the whitepaper, you will find:
                </h3>
                <ul className="space-y-3 mt-4 mb-10.5">
                  <li className="flex items-start gap-x-2">
                    <span className="size-4 mt-1 rounded-full bg-secondary  shrink-0 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="7"
                        viewBox="0 0 10 7"
                        fill="none"
                      >
                        <path
                          d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                          className="fill-accent "
                        />
                      </svg>
                    </span>
                    <p className="text-secondary/80">
                      An analysis of where execution slows down most often, and
                      why those slowdowns are rarely caused by a lack of effort
                    </p>
                  </li>
                  <li className="flex items-start gap-x-2">
                    <span className="size-4 mt-1 rounded-full bg-secondary  shrink-0 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="7"
                        viewBox="0 0 10 7"
                        fill="none"
                      >
                        <path
                          d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                          className="fill-accent "
                        />
                      </svg>
                    </span>
                    <p className="text-secondary/80">
                      Data showing why increased communication has not improved
                      clarity
                    </p>
                  </li>
                  <li className="flex items-start gap-x-2">
                    <span className="size-4 mt-1 rounded-full bg-secondary  shrink-0 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="7"
                        viewBox="0 0 10 7"
                        fill="none"
                      >
                        <path
                          d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                          className="fill-accent "
                        />
                      </svg>
                    </span>
                    <p className="text-secondary/80">
                      Insights into why planning feels heavier over time, even
                      when the strategy is clear
                    </p>
                  </li>
                  <li className="flex items-start gap-x-2">
                    <span className="size-4 mt-1 rounded-full bg-secondary  shrink-0 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="7"
                        viewBox="0 0 10 7"
                        fill="none"
                      >
                        <path
                          d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                          className="fill-accent "
                        />
                      </svg>
                    </span>
                    <p className="text-secondary/80">
                      A breakdown of where leaders trust artificial
                      intelligence, and where they remain cautious
                    </p>
                  </li>
                  <li className="flex items-start gap-x-2">
                    <span className="size-4 mt-1 rounded-full bg-secondary  shrink-0 flex items-center justify-center">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="7"
                        viewBox="0 0 10 7"
                        fill="none"
                      >
                        <path
                          d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                          className="fill-accent "
                        />
                      </svg>
                    </span>
                    <p className="text-secondary/80">
                      A clear explanation of why visibility is emerging as a
                      defining leadership advantage
                    </p>
                  </li>
                </ul>
                <p className="text-secondary/80">
                  The findings are based on survey responses from leaders
                  operating in hybrid and distributed environments. The
                  conclusions are practical and grounded in real operational
                  challenges.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        data-ns-animate
        data-delay="0.5"
        className="md:pb-10 pt-10 md:pt-0"
      >
        <div className="main-container">
          <div className="flex items-start gap-0 xl:gap-10 flex-col lg:flex-row justify-between pt-4 lg:pt-[100px] pb-8 md:pb-[110px]">
            <div className="lg:max-w-[420px] xl:max-w-[520px] w-full space-y-7 lg:space-y-14 text-center md:text-left">
              <h3
                data-ns-animate
                data-delay="0.2"
                className="text-heading-2 mb-3"
              >
                Key Findings
                <span className="text-gradient-strong"> Snapshot</span>
              </h3>
              <ul className="pt-6">
                <li className="flex items-center gap-2 p-3">
                  <div className="size-11 bg-background-4  rounded-full flex items-center justify-center shrink-0 p-1">
                    <div className="size-9 bg-white  rounded-full flex items-center justify-center shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] text-tagline-1 font-medium text-secondary ">
                      1
                    </div>
                  </div>
                  <p className="text-secondary/80 text-left">
                    64% of leaders struggle to get timely updates
                  </p>
                </li>
                <li>
                  <div className="h-px bg-stroke-1 w-full"></div>
                </li>
                <li className="flex items-center gap-2 p-3">
                  <div className="size-11 bg-background-4  rounded-full flex items-center justify-center shrink-0 p-1">
                    <div className="size-9 bg-white  rounded-full flex items-center justify-center shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] text-tagline-1 font-medium text-secondary ">
                      2
                    </div>
                  </div>
                  <p className="text-secondary/80 text-left">
                    Nearly one-third of leadership time goes to coordination
                  </p>
                </li>
                <li>
                  <div className="h-px bg-stroke-1  w-full"></div>
                </li>
                <li className="flex items-center gap-2 p-3">
                  <div className="size-11 bg-background-4  rounded-full flex items-center justify-center shrink-0 p-1">
                    <div className="size-9 bg-white  rounded-full flex items-center justify-center shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] text-tagline-1 font-medium text-secondary ">
                      3
                    </div>
                  </div>
                  <p className="text-secondary/80 text-left">
                    93% are open to AI planning support with human review
                  </p>
                </li>
                <li>
                  <div className="h-px bg-stroke-1 w-full"></div>
                </li>
                <li className="flex items-center gap-2 p-3">
                  <div className="size-11 bg-background-4  rounded-full flex items-center justify-center shrink-0 p-1">
                    <div className="size-9 bg-white  rounded-full flex items-center justify-center shrink-0 shadow-[0_1px_2px_0_rgba(0,0,0,0.15)] text-tagline-1 font-medium text-secondary ">
                      4
                    </div>
                  </div>
                  <p className="text-secondary/80 text-left">
                    Confidence drops significantly once execution begins
                  </p>
                </li>
              </ul>
              <p className="text-secondary/80">
                The takeaway is simple: Execution problems are visibility
                problems in disguise.
              </p>
            </div>
            <div className="relative">
              <figure
                data-ns-animate
                data-delay="0.6"
                className="md:mt-10 bg-white rounded-xl max-w-[980px] md:max-w-[870px] lg:max-w-[970px] xl:max-w-[880px] 2xl:max-w-[732px] w-full relative"
              >
                <Image
                  src="/whitepaper/leadership-2026/3.png"
                  alt="Execution visibility insights"
                  className="rounded-xl"
                  width={864}
                  height={864}
                  sizes="(max-width: 1024px) 90vw, 732px"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section data-ns-animate data-delay="0.4" className="xl:py-34 py-24">
        <div className="main-container">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
            <div className="order-2 md:order-1 relative w-full md:col-span-7 mx-auto md:mx-0">
              <figure
                data-ns-animate
                data-delay="0.3"
                className="p-2.5 rounded-xl"
              >
                <Image
                  src="/whitepaper/leadership-2026/4.png"
                  alt="Leadership team reviewing execution updates"
                  className="rounded-xl w-full h-full object-cover"
                  width={900}
                  height={675}
                  sizes="(max-width: 1024px) 90vw, 760px"
                />
              </figure>
            </div>
            <div className="order-1 md:order-2 md:col-span-5 md:self-center space-y-5 text-left mx-auto md:mx-0">
              <h2 data-ns-animate data-delay="0.2" className="text-heading-2">
                Who Should Read This{" "}
                <span className="text-gradient-strong">Whitepaper</span>
              </h2>
              <p className="text-secondary/80">
                This whitepaper is written for leaders responsible for outcomes,
                alignment, and execution.
              </p>
              <ul className="space-y-3">
                <li className="flex items-start gap-x-2">
                  <span className="size-4 mt-1 rounded-full bg-secondary shrink-0 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="7"
                      viewBox="0 0 10 7"
                      fill="none"
                    >
                      <path
                        d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                        className="fill-accent "
                      />
                    </svg>
                  </span>
                  <p className="text-secondary/80">
                    It is relevant for chief executives, managing directors,
                    senior managers, department heads, project leaders, and
                    transformation leads.
                  </p>
                </li>
                <li className="flex items-start gap-x-2">
                  <span className="size-4 mt-1 rounded-full bg-secondary shrink-0 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="7"
                      viewBox="0 0 10 7"
                      fill="none"
                    >
                      <path
                        d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                        className="fill-accent "
                      />
                    </svg>
                  </span>
                  <p className="text-secondary/80">
                    If you are accountable for ensuring that strategy translates
                    into results, this whitepaper will provide clarity on where
                    friction is emerging and what can be done about it.
                  </p>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section
        data-ns-animate
        data-delay="0.5"
        className="relative py-14 max-[426px]:py-10 md:py-10 xl:py-[100px] overflow-hidden bg-background-3 mb-24"
      >
        <div className="main-container">
          <div className="p-1 grid grid-cols-1 md:grid-cols-12 gap-10 rounded-4xl">
            <div className="md:col-span-5 w-full md:p-6 md:mt-10 space-y-5 text-left">
              <h2 data-ns-animate data-delay="0.2" className="text-heading-2">
                Why This Matters
                <span className="text-gradient-strong"> Now</span>
              </h2>
              <ul className="space-y-3">
                <li className="flex items-start gap-x-2">
                  <span className="size-4 mt-1 rounded-full bg-secondary shrink-0 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="7"
                      viewBox="0 0 10 7"
                      fill="none"
                    >
                      <path
                        d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                        className="fill-accent "
                      />
                    </svg>
                  </span>
                  <p className="text-secondary/80">
                    In 2026, leadership is not defined only by setting
                    direction. It is defined by how clearly leaders can see
                    progress while work is in motion.
                  </p>
                </li>
                <li className="flex items-start gap-x-2">
                  <span className="size-4 mt-1 rounded-full bg-secondary shrink-0 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="7"
                      viewBox="0 0 10 7"
                      fill="none"
                    >
                      <path
                        d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                        className="fill-accent "
                      />
                    </svg>
                  </span>
                  <p className="text-secondary/80">
                    Organizations that build structured visibility reduce
                    coordination effort, improve decision timing, and operate
                    with greater confidence.
                  </p>
                </li>
                <li className="flex items-start gap-x-2">
                  <span className="size-4 mt-1 rounded-full bg-secondary shrink-0 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="10"
                      height="7"
                      viewBox="0 0 10 7"
                      fill="none"
                    >
                      <path
                        d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                        className="fill-accent "
                      />
                    </svg>
                  </span>
                  <p className="text-secondary/80">
                    Organizations that rely on manual follow-ups and scattered
                    updates continue to experience drift.
                  </p>
                </li>
              </ul>
              <p className="text-secondary/80 font-medium">
                The difference is not intensity of effort. It is clarity of
                signals.
              </p>
            </div>
            <div className="md:col-span-7 w-full md:p-6 md:mt-10">
              <figure
                data-ns-animate
                data-delay="0.3"
                className="rounded-[28px] overflow-hidden bg-white"
              >
                <Image
                  src="/whitepaper/leadership-2026/5.png"
                  alt="Leadership visibility and coordination"
                  className="w-full h-full object-cover"
                  width={840}
                  height={630}
                  sizes="(max-width: 1024px) 90vw, 720px"
                />
              </figure>
            </div>
          </div>
        </div>
      </section>

      <section className="max-lg:mt-12 overflow-hidden mb-20">
        <div className="main-container">
          <div
            data-ns-animate
            data-delay="0.1"
            className="xl:py-10 md:py-8 py-4 relative xl:px-12 md:px-6 sm:px-4 px-3 bg-secondary rounded-[20px] grid grid-cols-12 gap-x-6 gap-y-4 xl:gap-x-12 md:gap-y-8 items-center overflow-visible"
          >
            <div className="absolute inset-0 -z-0 overflow-hidden rounded-[20px]">
              <div
                data-ns-animate
                data-delay="0.1"
                data-offset="200"
                className="absolute left-27 -top-50 -translate-x-1/2 w-[600px] h-[600px] rotate-[205deg] select-none pointer-events-none"
              >
                <figure>
                  <Image
                    className="size-full object-cover object-top"
                    src="/images/ns-img-493.png"
                    alt="Decorative gradient background"
                    width={500}
                    height={500}
                  />
                </figure>
              </div>
              <div
                data-ns-animate
                data-delay="0.1"
                data-offset="200"
                className="absolute -right-60 -bottom-50 w-[600px] h-[600px] rotate-[-305deg] select-none pointer-events-none"
              >
                <figure>
                  <Image
                    className="size-full object-cover object-top"
                    src="/images/ns-img-493.png"
                    alt="Decorative gradient background"
                    width={500}
                    height={500}
                  />
                </figure>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 xl:col-span-7 relative z-10">
              <div className="mx-auto xl:ml-auto w-full">
                <div className="relative w-full">
                  <figure className="rounded-xl overflow-hidden w-full">
                    <Image
                      src="/whitepaper/leadership-2026/6.png"
                      alt="Leadership 2026 whitepaper cover"
                      className="w-full h-full object-cover"
                      width={700}
                      height={520}
                      sizes="(max-width: 1024px) 100vw, 560px"
                    />
                  </figure>
                </div>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-5 xl:col-span-5 relative z-10">
              <div className="space-y-5 xl:max-w-full max-w-[500px] mx-auto xl:mx-0 text-left">
                <div data-ns-animate data-delay="0.2" className="space-y-3">
                  <h2 data-ns-animate data-delay="0.3" className="text-white">
                    Download the full whitepaper
                  </h2>
                  <p className="text-white/90 text-lg">
                    Leadership is evolving, and visibility is no longer
                    optional.
                  </p>
                  <p className="text-white/80">
                    Download the complete Leadership 2026 whitepaper to
                    understand where execution slows, how AI fits responsibly
                    into leadership workflows, and what capabilities leaders
                    need to build next.
                  </p>
                  <div
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="50"
                    data-instant
                    className="w-full md:w-auto mt-6 mx-0"
                  >
                    <div className="group/btn-v2 inline-block {=$class} rounded-full duration-500 transition-transform ease-in-out">
                      <button
                        type="button"
                        data-report-download
                        aria-haspopup="dialog"
                        className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium whitespace-normal md:whitespace-nowrap lowercase px-6 h-12 md:h-auto"
                      >
                        <span className="inline-block transition-transform duration-300 ease-in-out capitalize md:hidden">
                          Download the whitepaper
                        </span>
                        <span className="hidden md:inline-block transition-transform duration-300 ease-in-out capitalize">
                          Download the whitepaper
                        </span>

                        <div className="relative overflow-hidden size-6">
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
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReportDownloadModal />
    </>
  );
}

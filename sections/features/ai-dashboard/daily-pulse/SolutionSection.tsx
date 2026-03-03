export type SolutionItem = {
  title: string;
  desc: string;
  borderImage: string;
  borderClass: string;
  imageLight: string;
  imageDark: string;
};

export type SolutionSectionProps = {
  solutions: SolutionItem[];
};

export default function SolutionSection({ solutions }: SolutionSectionProps) {
  return (
    //         <!-- =========================
    // Get started section
    // ===========================-->
    <>
      <section
        className="relative py-[50px] md:py-[80px] lg:py-[100px] bg-background-3"
        aria-label="Hero section"
      >
        <div className="main-container">
          <div className="grid grid-cols-12 xl:gap-[60px] gap-y-12 items-start">
            <div className="col-span-12 xl:col-span-6 lg:sticky lg:top-28">
              <div className="space-y-7 xl:text-left text-center">
                <div className="space-y-3">
                  <h2
                    data-ns-animate
                    data-delay="0.2"
                    className="xl:max-w-[629px] w-full xl:mx-0 mx-auto"
                  >
                    A real-time operational
                    <span className="text-gradient-strong">
                      {" "}
                      signal for leaders.
                    </span>
                  </h2>
                  <p
                    data-ns-animate
                    data-delay="0.3"
                    className="xl:max-w-[544px]"
                  >
                    Daily Pulse consolidates work patterns, progress signals,
                    updates, and emerging risks from across the
                    organization—giving leaders a clean, accurate daily brief
                    they can rely on.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-span-12 xl:col-span-6">
              <div className="stack-cards js-stack-cards xl:max-w-full max-w-[820px] xl:mx-0 mx-auto">
                {solutions.map((solution) => (
                  <div
                    key={solution.title}
                    className="stack-cards__item js-stack-cards__item p-2 relative rounded-[20px] z-20 flex items-center justify-center sm:max-w-[483px] max-w-full sm:mx-0 mx-auto w-full overflow-hidden"
                  >
                    <figure className={solution.borderClass}>
                      <img src={solution.borderImage} alt="step" />
                    </figure>
                    <div className="relative z-10 p-8 rounded-[14px] sm:max-w-[467px] max-w-full w-full space-y-6 bg-white ">
                      <div className="space-y-1">
                        <p className="text-heading-5 text-secondary ">
                          {solution.title}
                        </p>
                        <p>{solution.desc}</p>
                      </div>
                      <figure className="max-w-[403px] w-full rounded-2xl overflow-hidden">
                        <img
                          src={solution.imageLight}
                          alt="step"
                          className=" block md:max-h-[315px] md:min-h-[315px]"
                        />
                        <img
                          src={solution.imageDark}
                          alt="step"
                          className="hidden  md:max-h-[315px] md:min-h-[315px]"
                        />
                      </figure>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

type ProcessSectionProps = {
  heading: string;
  gradientHeading: string;
  description: string;
  steps: any;
};
export default function ProcessSection({
  heading,
  gradientHeading,
  description,
  steps,
}: ProcessSectionProps) {
  return (
    <section className="bg-black ">
      <div className="main-container">
        <div className="flex lg:flex-row flex-col items-start lg:gap-[100px] md:gap-y-20 gap-y-10 pt-14 md:pt-16 lg:pt-[88px] xl:pt-[150px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[150px]">
          <div className="w-full lg:flex-1 lg:sticky lg:top-28 lg:max-w-full max-w-[520px] lg:mx-0 mx-auto text-center lg:text-left">
            <span
              data-ns-animate
              data-delay="0.2"
              className="badge mb-5"
              style={{
                background: "#ffffff",
                border: "2px solid #343434",
                fontWeight: "500",
              }}
            >
              {" "}
              The Process{" "}
            </span>
            <h2 data-ns-animate data-delay="0.3" className="mb-3 text-white">
              {heading}
              <span className="text-gradient-strong"> {gradientHeading}</span>
            </h2>
            <p
              data-ns-animate
              data-delay="0.4"
              className="mb-14 lg:max-w-[620px] text-white"
            >
              {description}
            </p>
            <div data-ns-animate data-delay="0.5">
              <a
                href="/how-efforti-works"
                className="btn btn-secondary hover:btn-white btn-md   w-[85%] md:w-auto"
              >
                <span>See How Efforti Works?</span>
              </a>
            </div>
          </div>

          <div className="w-full lg:flex-1 stack-cards js-stack-cards lg:max-w-full md:max-w-[65%] max-w-[90%] lg:mx-0 mx-auto">
            {steps.map((data: any, index: any) => (
              <div
                key={index}
                className="p-8 bg-background-1  rounded-xl space-y-6 stack-cards__item js-stack-cards__item border border-stroke-1/90  max-sm:min-h-[255px]"
              >
                <div className="text-center mx-auto">
                  <img className="w-10" src={data.icon} alt="capture" />
                </div>
                <div className="space-y-1">
                  <h5>{data.title}</h5>
                  <p>{data.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

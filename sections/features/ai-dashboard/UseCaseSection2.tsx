import Image from "next/image";

type UseCasesSection2Props = {
  peopleList: Array<{
    name: string;
    position: string;
    desc: string;
    image: string;
  }>;
  heading: string;
  gradientHeading: string;
  description: string;
};

export default function UseCasesSection2({
  peopleList,
  heading,
  gradientHeading,
  description,
}: UseCasesSection2Props) {
  return (
    <>
      {/* <!-- =========================
Testimonial section
===========================--> */}
      <section className="bg-background-3 pt-14 md:pt-16 lg:pt-[88px] xl:pt-[100px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px] ">
        <div className="main-container">
          <div className="text-center space-y-5 max-w-[850px] mx-auto mb-[70px]">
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
              USE CASES
            </span>
            <h2 data-ns-animate data-delay="0.2">
              {heading}
              <span className="text-gradient-strong">{gradientHeading}</span>
            </h2>
            <p>{description}</p>
          </div>

          <div className="relative z-0 mt-[10px] stack-cards js-stack-cards">
            {peopleList.map((data, index) => {
              const isEven = index % 2 === 0;
              return (
                <div
                  className={`relative z-0 stack-cards__item js-stack-cards__item ${""}`}
                  style={{
                    marginTop: index === 0 ? 0 : "var(--stack-cards-gap)",
                  }}
                  key={data.name}
                >
                  <div className="w-full h-full bg-white  absolute -z-10 overflow-hidden rounded-[20px]">
                    <figure
                      data-ns-animate
                      data-delay="0.5"
                      data-direction="right"
                      data-offset="100"
                      data-start="top 10%"
                      className={`-z-10 absolute lg:-top-[170%] md:-top-[65%] sm:-top-[75%] select-none -top-[110%] size-[1060px] pointer-events-none ${
                        isEven
                          ? "-right-[75%] lg:-right-[40%] md:-right-[70%] md:rotate-[60deg] rotate-[10deg]"
                          : "-left-[75%] lg:-left-[40%] md:-left-[70%] md:-rotate-[60deg] -rotate-[10deg]"
                      }`}
                    >
                      <Image
                        src="/images/ns-img-502.png"
                        alt="Decorative gradient"
                        width={1251}
                        height={1252}
                        sizes="1060px"
                      />
                    </figure>
                  </div>
                  <div
                    className={`flex flex-col lg:flex-row ${
                      isEven ? "" : "lg:flex-row-reverse"
                    }`}
                  >
                    <div
                      className={`sm:flex-1/2 lg:py-16 py-10 sm:py-6 md:py-10 sm:px-0 px-6 ${
                        isEven
                          ? "lg:pl-14 sm:pl-10 sm:text-left"
                          : "lg:pr-14 sm:pr-10 sm:text-right"
                      }`}
                    >
                      <div className="md:max-w-[620px] max-w-[640px] sm:mx-0 mx-auto text-center sm:text-inherit space-y-4">
                        <div className="flex items-start gap-3 text-primary">
                          <span className="text-[56px] leading-none font-black drop-shadow-sm">
                            “
                          </span>
                          <p className="text-heading-4 sm:text-heading-3 font-semibold text-secondary  leading-tight">
                            {data.position}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-green-200 bg-green-50/80 shadow-sm p-5 sm:p-6 text-left">
                          <p className="text-tagline-1 font-semibold text-green-700 mb-2 uppercase tracking-[0.14em]">
                            What they say
                          </p>
                          <p
                            data-ns-animate
                            data-delay="0.1"
                            className="text-body-2 sm:text-body-1 font-semibold text-secondary  leading-relaxed"
                          >
                            {data.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="sm:flex-1/2 lg:pe-[42px] 2xl:pe-[100px]">
                      <div className="relative h-full">
                        <figure
                          data-ns-animate
                          data-delay="0.4"
                          data-direction="left"
                          data-offset="100"
                          className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto ${
                            isEven ? "md:-right-10" : "md:left-0"
                          }`}
                        >
                          <Image
                            src={data.image}
                            alt={data.position}
                            className="w-[100%] h-full"
                            width={455}
                            height={549}
                            sizes="(max-width: 768px) 70vw, 300px"
                          />
                        </figure>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

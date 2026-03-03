type WhoExperienceItem = {
  title: string;
  description: string;
  image: string;
};

type WhoExperiencesThisProps = {
  whoExperiences: WhoExperienceItem[];
};

export default function WhoExperiencesThis({
  whoExperiences,
}: WhoExperiencesThisProps) {
  const first = whoExperiences[0];
  const second = whoExperiences[1];
  const third = whoExperiences[2];

  return (
    <>
      {/* <!-- =========================
Feature section
===========================--> */}
      <section className="bg-white  pb-[100px] md:pb-[85px] xl:pb-[100px] pt-[100px]">
        <div className="main-container">
          <div className="space-y-[40px] md:space-y-[50px] lg:space-y-[60px] xl:space-y-[70px] flex flex-col items-center">
            <div className="text-center space-y-5 max-w-[628px] mx-auto">
              <div className="space-y-3">
                <h2 data-ns-animate data-delay="0.2">
                  Who{" "}
                  <span className="text-gradient-strong">
                    Experiences this?
                  </span>
                </h2>
              </div>
            </div>

            {/* <!-- cards  --> */}
            <div className="flex items-center justify-center flex-col xl:flex-row gap-8">
              {/* <!-- card one  --> */}
              <article
                data-ns-animate
                data-delay="0.4"
                className="max-w-[408px] w-full pt-[29px] px-0 sm:px-2.5 overflow-hidden space-y-[72px] bg-background-3  rounded-[20px] relative h-[493px]"
              >
                {/* <!-- card heading  --> */}
                <div className="space-y-4 max-w-[350px] mx-auto text-center xl:text-left pl-4 mb-0">
                  <h3 className="text-heading-5">{first?.title ?? ""}</h3>
                  <p>{first?.description ?? ""}</p>
                </div>

                {/* <!-- card description   --> */}
                <div
                  data-animation-type="to"
                  data-ns-animate
                  data-direction="up"
                  data-offset="0"
                  data-delay="0.7"
                  data-rotation="-7"
                  className="group px-6 max-w-[350px] py-8 md:bg-white  w-full flex flex-col items-center justify-center rounded-2xl gap-y-9 absolute md:top-[80%] left-[3%]"
                >
                  <figure
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="100"
                    className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto`}
                  >
                    <img
                      src={first?.image ?? "/images/problems.png"}
                      alt="shape"
                      className="md:w-[70%] md:ml-10 h-full"
                    />
                  </figure>
                </div>
              </article>

              {/* <!-- card two  --> */}
              <article
                data-ns-animate
                data-delay="0.5"
                className="max-w-[408px] h-[493px] pt-[29px] sm:px-[29px] overflow-hidden space-y-[72px] bg-background-3 rounded-[20px] w-full"
              >
                {/* <!-- card heading  --> */}
                <div className="space-y-4 text-center xl:text-left mb-0">
                  <h3 className="text-secondary text-heading-5">
                    {second?.title ?? ""}
                  </h3>
                  <p className="">{second?.description ?? ""}</p>
                </div>

                {/* <!-- card description   --> */}
                <div
                  data-ns-animate
                  data-delay="0.3"
                  data-offset="100"
                  data-start="top 110%"
                  className="px-6 py-8 md:bg-black w-full rounded-2xl space-y-9 md:mt-62"
                >
                  <figure
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="100"
                    className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto`}
                  >
                    <img
                      src={second?.image ?? "/images/problems.png"}
                      alt="shape"
                      className="md:w-[70%] md:ml-10 h-full"
                    />
                  </figure>
                </div>
              </article>

              {/* <!-- card three  --> */}
              <article
                data-ns-animate
                data-delay="0.6"
                className="max-w-[408px] pt-[29px] px-0 sm:px-2.5 overflow-hidden space-y-[72px] bg-background-3  rounded-[20px] relative h-[493px] w-full"
              >
                {/* <!-- card heading  --> */}
                <div className="space-y-4 max-w-[350px] mx-auto text-center xl:text-left pl-4 mb-0">
                  <h3 className="text-heading-5">{third?.title ?? ""}</h3>
                  <p>{third?.description ?? ""}</p>
                </div>

                {/* <!-- card description   --> */}
                <div
                  data-animation-type="to"
                  data-ns-animate
                  data-delay="0.7"
                  data-rotation="7"
                  data-offset="0"
                  // className="group px-6 py-8 space-y-2 bg-white  rounded-2xl pb-20 absolute top-[70%] -right-1.5 sm:right-[8%] w-[350px]"
                  className="group px-6 max-w-[350px] py-8 md:bg-white  w-full flex flex-col items-center justify-center rounded-2xl gap-y-9 absolute md:top-[80%] left-[3%]"
                >
                  <figure
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="100"
                    className={`max-md:flex max-md:items-center max-md:justify-center md:absolute md:bottom-0 lg:max-w-[425px] md:max-w-[350px] sm:max-w-[300px] max-w-[250px] md:mx-0 mx-auto left-0`}
                  >
                    <img
                      src={third?.image ?? "/images/problems.png"}
                      alt="shape"
                      className="md:w-[70%] md:ml-10 h-full"
                    />
                  </figure>
                </div>
              </article>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

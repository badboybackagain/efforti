type FeatureCard = {
  image: string;
  title: string;
  description?: string;
  route?: string;
};

export default function FeaturesSection({
  featureList,
}: {
  featureList: FeatureCard[];
}) {
  return (
    <section
      className="py-16 md:py-20 lg:py-[90px] xl:py-[100px] bg-background-3 "
      aria-label="Features"
    >
      <div className="main-container">
        <div className="space-y-10 md:space-y-[70px]">
          {/* <!-- feature heading  --> */}
          <div className="space-y-5 flex flex-col items-center justify-center">
            <span
              data-ns-animate
              data-delay="0.1"
              className="badge "
              style={{
                background: "#ffffff",
                border: "2px solid #343434",
                fontWeight: "500",
              }}
            >
              Features
            </span>
            <h2
              data-ns-animate
              data-delay="0.2"
              className="max-w-[578px] text-heading-4 md:text-heading-2 text-center"
            >
              Everything you need to{" "}
              <span className="text-gradient-strong">Stand out</span>
            </h2>
          </div>

          {/* <!-- feature cards  -->
      <!-- 1st row cards  --> */}
          <div className="grid grid-cols-12 items-center justify-center sm:gap-x-8 gap-y-12 md:gap-y-[70px]">
            {featureList.map((data, index) => {
              const Wrapper = data.route ? "a" : "div";
              return (
                <div
                  key={index}
                  data-ns-animate
                  data-delay="0.3"
                  className="space-y-3 lg:col-span-4 col-span-12 md:col-span-6"
                >
                  <Wrapper
                    href={data.route}
                    className="max-w-[409px] w-full rounded-[20px] bg-white p-2.5 block transition-all duration-300 ease-in-out hover:shadow-xl hover:-translate-y-1"
                  >
                    <figure className="overflow-hidden rounded-xl">
                      <img
                        src={data.image}
                        alt={data.title || "Feature image"}
                        className="w-full h-full object-cover block"
                        loading="lazy"
                      />
                    </figure>
                  </Wrapper>

                  <div className="space-y-1">
                    <h3 className="text-[22px] sm:text-heading-5">
                      {data.title}
                    </h3>
                    <p>
                      {data.description ||
                        "Store, access, and manage data from anywhere."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="w-[90%] sm:w-auto justify-self-center text-center">
            <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
              <a
                href="/contact/book-demo"
                className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
              >
                <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                  Start your journey now
                </span>

                <div className="relative overflow-hidden size-6">
                  {/* <!-- one  --> */}
                  <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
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
    </section>
  );
}

export default function HeroSection() {
  return (
    //          <!-- =========================
    // Benefits section
    // ===========================-->
    <section className="py-[150px]">
      <div className="main-container">
        {/* <!-- Benefits Section --> */}
        <div className="flex flex-col gap-x-[70px] items-center md:flex-row-reverse justify-between">
          {/* <!-- Features Image --> */}
          <div className="relative w-full md:w-1/2">
            <figure
              data-ns-animate
              data-delay="0.4"
              className="max-w-[452px] h-auto justify-self-end"
            >
              <img
                src="./images/ns-img-30.png"
                alt="features Images"
                className="w-full h-full object-cover object-center block "
              />
              <img
                src="./images/ns-img-dark-11.png"
                alt="features Images"
                className="w-full h-full object-cover object-center hidden "
              />
            </figure>

            <div className="absolute flex flex-col items-center z-20 top-[55%] -left-[8.5%]">
              <figure
                data-ns-animate
                data-delay="0.5"
                className="max-w-[320px] rounded-2xl overflow-hidden self-end h-[74px]"
              >
                <img
                  src="./images/ns-img-36.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-3 object-cover block "
                />
                <img
                  src="./images/ns-img-dark-17.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-3 object-cover hidden "
                />
              </figure>
              <figure
                data-ns-animate
                data-delay="0.6"
                className="max-w-[320px] rounded-2xl overflow-hidden h-[74px] my-3"
              >
                <img
                  src="./images/ns-img-37.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-3 object-cover block "
                />
                <img
                  src="./images/ns-img-dark-18.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-3 object-cover hidden "
                />
              </figure>
              <figure
                data-ns-animate
                data-delay="0.7"
                className="max-w-[300px] rounded-2xl overflow-hidden relative z-40 max-h-[72px]"
              >
                <img
                  src="./images/ns-img-38.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover block "
                />
                <img
                  src="./images/ns-img-dark-19.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover hidden "
                />
              </figure>
              <figure
                data-ns-animate
                data-delay="0.8"
                className="max-w-[280px] rounded-2xl overflow-hidden max-h-[72px] -mt-[37px] z-30"
              >
                <img
                  src="./images/ns-img-39.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover block "
                />
                <img
                  src="./images/ns-img-dark-20.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover hidden "
                />
              </figure>
              <figure
                data-ns-animate
                data-delay="0.9"
                className="max-w-[260px] rounded-2xl overflow-hidden max-h-[72px] -mt-[37px] z-20"
              >
                <img
                  src="./images/ns-img-40.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover block "
                />
                <img
                  src="./images/ns-img-dark-21.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover hidden "
                />
              </figure>
              <figure
                data-ns-animate
                data-delay="1"
                className="max-w-[240px] rounded-2xl overflow-hidden max-h-[72px] -mt-[37px]"
              >
                <img
                  src="./images/ns-img-41.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover block "
                />
                <img
                  src="./images/ns-img-dark-22.png"
                  alt="Sub features"
                  className="w-full h-auto object-center shadow-2 object-cover hidden "
                />
              </figure>
            </div>
          </div>
          <div className="w-full md:w-1/2">
            <div className="mb-13">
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
                Get in Touch
              </span>
              <h2
                data-ns-animate
                data-delay="0.3"
                className="text-heading-2 mb-3"
              >
                We’re here to help you{" "}
                <span className="text-gradient-strong">Lead with clarity.</span>
              </h2>
              <p data-ns-animate data-delay="0.4" className="lg:max-w-[596px]">
                Whether you want a product walkthrough, need guidance choosing
                the right plan, or simply want to explore if Efforti fits your
                workflow — we’re just one message away.
              </p>
            </div>
            {/* <div className="flex md:flex-row flex-col gap-y-3 md:gap-y-0 items-center justify-start gap-x-4">
              <div
                data-ns-animate
                data-delay="0.4"
                data-direction="left"
                data-offset="50"
                data-instant
                className="w-[90%] md:w-auto"
              >
                <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                  <a
                    href="/contact/book-demo"
                    className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                  >
                    <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                      Start Free Trial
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
                  </a>
                </div>
              </div>

              <div
                data-ns-animate
                data-delay="0.5"
                data-direction="left"
                data-offset="50"
                data-instant
                className="group w-[90%] md:w-auto"
              >
                <a
                  href="/contact"
                  className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 group-hover:bg-secondary group-hover:scale-101 text-center transition-all duration-500 ease-in-out font-normal text-nowrap lowercase bg-[#EAECEB] border-stroke-7 text-secondary group-hover:text-accent px-6 py-2.5 text-tagline-1 md:px-8 md:py-3.5 w-full md:w-auto mx-auto md:mx-0"
                >
                  <span className="inline-block capitalize transition-transform duration-300 ease-in-out first-letter:uppercase">
                    Talk to Sales
                  </span>
                </a>
              </div>
            </div> */}
            {/* <ul className="list-none">
              <li
                data-ns-animate
                data-delay="0.5"
                className="flex items-center gap-3 py-2"
              >
                <div>
                  <span className="ns-shape-8 text-[36px] text-secondary "></span>
                </div>
                <div>
                  <p className="font-medium text-secondary ">
                    Loyality
                  </p>
                  <p className="text-tagline-2 text-secondary/60 ">
                    Strengthen customer relationships with contextual, real-time
                    conversations.
                  </p>
                </div>
              </li>
              <li
                data-ns-animate
                data-delay="0.6"
                className="flex items-center gap-3 py-2"
              >
                <div>
                  <span className="ns-shape-46 text-[36px] text-secondary "></span>
                </div>

                <div>
                  <p className="font-medium text-secondary ">
                    Speed
                  </p>
                  <p className="text-tagline-2 text-secondary/60 ">
                    Automate routine queries and let agents step in when needed.
                  </p>
                </div>
              </li>
              <li
                data-ns-animate
                data-delay="0.7"
                className="flex items-center gap-3 py-2"
              >
                <div>
                  <span className="ns-shape-47 text-[36px] text-secondary "></span>
                </div>

                <div>
                  <p className="font-medium text-secondary ">
                    Personalization
                  </p>
                  <p className="text-tagline-2 text-secondary/60 ">
                    Use customer data to initiate tailored, interactive
                    conversations.
                  </p>
                </div>
              </li>
            </ul> */}
          </div>
        </div>
      </div>
    </section>
  );
}

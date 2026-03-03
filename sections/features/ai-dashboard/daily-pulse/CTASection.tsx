import VideoModalButton from "@/components/VideoModalButton";

const CTASection = () => {
  return (
    <>
      {/* <!-- =========================
CTA section
===========================--> */}
      <section className="pb-14 pt-14 md:pb-16 md:pt-16 lg:pb-[88px] lg:pt-[88px] xl:pb-[100px] xl:pt-[100px] bg-background-13 ">
        <div className="main-container">
          <div className="text-center">
            <h2 data-ns-animate data-delay="0.1" className="mb-3">
              Lead with
              <span className="text-gradient-strong"> Real-time</span> clarity.
            </h2>
            <p
              data-ns-animate
              data-delay="0.2"
              className="mb-8 lg:max-w-[390px] mx-auto"
            >
              See what your teams accomplished today—without asking.
            </p>

            <div className="flex md:flex-row flex-col gap-y-3 md:gap-y-0 items-center justify-center gap-x-4 mb-10">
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
                    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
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
                className="w-[90%] md:w-auto"
              >
                <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                  <VideoModalButton
                    videoSrc="https://www.youtube.com/embed/HWdg33EGqro?rel=0&autoplay=1"
                    title="Efforti AI Video"
                    className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-gray-v2 group-hover/btn-v2:btn-secondary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                  >
                    <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                      Explore Full Dashboard Suite
                    </span>

                    <div className="relative overflow-hidden size-6">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        id="Layer_1"
                        data-name="Layer 1"
                        viewBox="0 0 24 24"
                        width={22}
                        height={22}
                      >
                        <path d="M22,16.051V7.5c0-2.481-2.019-4.5-4.5-4.5H6.5c-2.481,0-4.5,2.019-4.5,4.5v8.551c-1.14,.232-2,1.242-2,2.449,0,1.379,1.122,2.5,2.5,2.5H21.5c1.378,0,2.5-1.121,2.5-2.5,0-1.208-.86-2.217-2-2.449ZM3,7.5c0-1.93,1.57-3.5,3.5-3.5h11c1.93,0,3.5,1.57,3.5,3.5v8.5h-5.5c-.133,0-.26,.053-.354,.146l-.854,.854h-4.586l-.854-.854c-.094-.094-.221-.146-.354-.146H3V7.5Zm18.5,12.5H2.5c-.827,0-1.5-.673-1.5-1.5s.673-1.5,1.5-1.5h5.793l.854,.854c.094,.094,.221,.146,.354,.146h5c.133,0,.26-.053,.354-.146l.854-.854h5.793c.827,0,1.5,.673,1.5,1.5s-.673,1.5-1.5,1.5Z" />
                        </svg>
                      </div>
                  </VideoModalButton>
                </div>
              </div>
            </div>

            <ul className="flex flex-wrap md:flex-row max-lg:gap-5 items-center justify-center gap-[42px] mt-8">
              <li
                data-ns-animate
                data-delay="0.4"
                className="flex gap-3 items-center"
              >
                <span className="bg-secondary  rounded-full size-[18px] shrink-0 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                    className="shrink-0"
                  >
                    <path
                      d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                      fill="white"
                    />
                  </svg>
                </span>
                <p>ISO Compliant</p>
              </li>
              <li
                data-ns-animate
                data-delay="0.5"
                className="flex gap-3 items-center"
              >
                <span className="bg-secondary  rounded-full size-[18px] shrink-0 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                    className="shrink-0"
                  >
                    <path
                      d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                      fill="white"
                    />
                  </svg>
                </span>
                <p>SOC2-Inspired Controls</p>
              </li>
              <li
                data-ns-animate
                data-delay="0.6"
                className="flex gap-3 items-center"
              >
                <span className="bg-secondary  rounded-full size-[18px] shrink-0 flex items-center justify-center">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="8"
                    viewBox="0 0 10 8"
                    fill="none"
                    className="shrink-0"
                  >
                    <path
                      d="M4.31661 7.25605L9.74905 1.92144C10.0836 1.5959 10.0836 1.0697 9.74905 0.744158C9.41446 0.418614 8.87363 0.418614 8.53904 0.744158L3.7116 5.49012L1.46096 3.28807C1.12636 2.96253 0.585538 2.96253 0.250945 3.28807C-0.0836483 3.61362 -0.0836483 4.13982 0.250945 4.46536L3.1066 7.25605C3.27347 7.41841 3.49253 7.5 3.7116 7.5C3.93067 7.5 4.14974 7.41841 4.31661 7.25605Z"
                      fill="white"
                    />
                  </svg>
                </span>
                <p>GDPR Ready</p>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
};
export default CTASection;

type PlaybookCtaContent = {
  heading: string;
  description?: string;
  cta: {
    label: string;
    href: string;
  };
  images: Array<{
    src: string;
    alt: string;
  }>;
};

const defaultContent: PlaybookCtaContent = {
  heading: "Download The Leadership Clarity Playbook",
  cta: {
    label: "Download now",
    href: "/contact/book-demo",
  },
  images: [
    {
      src: "/images/sb/playbook/4.jpg",
      alt: "Smiling person on phone",
    },
    {
      src: "/images/sb/playbook/5.jpg",
      alt: "Team collaborating",
    },
    {
      src: "/images/sb/playbook/6.jpg",
      alt: "Person using phone outdoors",
    },
  ],
};

const DownloadPlayBookCTA2 = ({
  content = defaultContent,
}: {
  content?: PlaybookCtaContent;
}) => {
  const [imageOne, imageTwo, imageThree] = content.images;
  return (
    <>
      <section className="max-lg:mt-12 overflow-hidden">
        <div className="main-container">
          <div
            data-ns-animate
            data-delay="0.1"
            className="xl:py-[70px] md:py-14 py-10 relative xl:px-20 md:px-10 px-6 bg-background-3  rounded-[20px] grid grid-cols-12 xl:gap-[100px] md:gap-y-14 gap-y-10 items-center overflow-hidden"
          >
            {/* <!-- gradient bg  -->, */}
            <div
              data-ns-animate
              data-delay="0.2"
              data-direction="left"
              data-offset="100"
              className="absolute select-none pointer-events-none -top-[90%] md:-top-[73%] lg:-top-[70%] -left-[65%] max-[376px]:-left-[76%] md:-left-[30%] lg:-left-[21%] xl:-left-[15%] rotate-[34deg] w-[500px] h-[600px]"
            >
              <img
                src="/images/ns-img-498.png"
                alt="Decorative gradient background overlay"
                className="w-full h-full object-cover"
              />
            </div>{" "}
            <div
              data-ns-animate
              data-delay="0.2"
              data-direction="left"
              data-offset="100"
              className="absolute select-none pointer-events-none -bottom-[90%] md:-bottom-[73%] lg:-bottom-[70%] -right-[65%] max-[376px]:-right-[76%] md:-right-[30%] lg:-right-[21%] xl:-right-[15%] rotate-[134deg] w-[500px] h-[600px]"
            >
              <img
                src="/images/ns-img-498.png"
                alt="Decorative gradient background overlay"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="col-span-12 xl:col-span-6 relative z-10 order-2 xl:order-1">
              <div className="space-y-5 xl:max-w-full max-w-[500px] mx-auto xl:mx-0 text-center xl:text-left">
                <div data-ns-animate data-delay="0.2" className="space-y-3">
                  <h2 data-ns-animate data-delay="0.3" className="text-black">
                    {content.heading}
                  </h2>
                  {content.description ? <p>{content.description}</p> : null}
                  <div
                    data-ns-animate
                    data-delay="0.4"
                    data-direction="left"
                    data-offset="50"
                    data-instant
                    className="w-[90%] md:w-auto mt-10 mx-auto"
                  >
                    <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                      <a
                        href={content.cta.href}
                        className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                      >
                        <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                          {content.cta.label}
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
                </div>
              </div>
            </div>
            <div className="col-span-12 xl:col-span-6 relative z-10 order-1 xl:order-2">
              <div className="mx-auto xl:ml-auto">
                <div className="relative md:h-[360px]">
                  {/* Mobile/tablet stack */}
                  <div className="flex flex-col gap-4 md:hidden">
                    <figure className="aspect-[4/3] rounded-lg overflow-hidden shadow-md">
                      <img
                        src={imageTwo?.src}
                        alt={imageTwo?.alt ?? "Playbook image"}
                        className="w-full h-full object-cover"
                      />
                    </figure>
                    <figure className="aspect-[3/4] rounded-lg overflow-hidden hidden md:block shadow-md">
                      <img
                        src={imageOne?.src}
                        alt={imageOne?.alt ?? "Playbook image"}
                        className="w-full h-full object-cover"
                      />
                    </figure>
                    <figure className="aspect-[4/3] rounded-lg overflow-hidden hidden md:block shadow-md">
                      <img
                        src={imageThree?.src}
                        alt={imageThree?.alt ?? "Playbook image"}
                        className="w-full h-full object-cover"
                      />
                    </figure>
                  </div>

                  {/* Desktop clustered layout */}
                  <div className="hidden md:flex gap-4">
                    <div data-ns-animate data-delay="0.2" className="space-y-3">
                      <figure className="mt-28 h-[200px] w-[160px] rounded-lg overflow-hidden shadow-lg">
                        <img
                          src={imageOne?.src}
                          alt={imageOne?.alt ?? "Playbook image"}
                          className="w-full h-full object-cover"
                        />
                      </figure>
                    </div>
                    <div>
                      <div
                        data-ns-animate
                        data-delay="0.2"
                        className="space-y-3"
                      >
                        <figure className="rounded-lg w-[300px] overflow-hidden shadow-lg">
                          <img
                            src={imageTwo?.src}
                            alt={imageTwo?.alt ?? "Playbook image"}
                            className="w-full h-full object-cover"
                          />
                        </figure>
                      </div>
                      <div
                        data-ns-animate
                        data-delay="0.2"
                        className="space-y-3"
                      >
                        <figure className="mt-5 rounded-lg w-[240px] overflow-hidden shadow-lg">
                          <img
                            src={imageThree?.src}
                            alt={imageThree?.alt ?? "Playbook image"}
                            className="w-full h-full object-cover"
                          />
                        </figure>
                      </div>
                    </div>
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

export default DownloadPlayBookCTA2;

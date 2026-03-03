export default function Home() {
  const blogList = [
    {
      category: "Category 1",
      date: "01.01.2026",
      title: "How Business Owners Can Lead Without Micromanaging in 2026",
      route: "/how-to-lead-without-micromanaging",
      image: "/images/blogs/how_business_owners_can.jpg",
      tags: ["tag 1"],
    },
    {
      category: "Category 2",
      date: "03.01.2026",
      title: "Why Business Owners Stay Busy but Still Don’t Feel in Control",
      route: "/business-owners-busy-not-in-control",
      image: "/images/blogs/why_business_owners_stay.jpg",
      tags: ["tag 2"],
    },

    {
      category: "Category 1",
      date: "05.01.2026",
      title: "The Hidden Cost of Ambiguity Leaders Rarely See",
      route: "/hidden-cost-of-ambiguity-leadership",
      image: "/images/blogs/hidden_cost_of_ambiguity.jpg",
      tags: ["tag 2"],
    },

    {
      category: "Category 2",
      date: "07.01.2026",
      title: "From Micromanagement to Momentum",
      route: "/from-micromanagement-to-momentum",
      image: "/images/blogs/micromanagement_to_momentum.jpg",
      tags: ["tag 2"],
    },

    {
      category: "Category 1",
      date: "09.01.2026",
      title: "How Leaders Keep Everyone Aligned Without Living in Meetings",
      route: "/keep-teams-aligned-without-meetings",
      image: "/images/blogs/how_leaders_keep_aligned.jpg",
      tags: ["tag 2"],
    },
  ];
  return (
    <>
      <main>
        {/* <!-- =============================================
     Blog List
============================================= --> */}
        <section className="md:pt-[160px] pt-[120px] pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px]">
          <div className="main-container">
            <div className="text-center space-y-3 mb-14 md:mb-[70px]">
              <h2 data-ns-animate data-delay="0.2">
                Our recent
                <span className="text-gradient-strong"> News & Insights</span>
              </h2>
              <p
                data-ns-animate
                data-delay="0.3"
                className="max-w-[738px] mx-auto"
              >
                Our recent news and insights highlight the latest developments,
                achievements, and thought leadership shaping our journey
                forward. From product innovations and strategic partnerships to
                industry trends
              </p>
            </div>

            {/* <!-- Blog List --> */}
            <div className="grid grid-cols-12 max-md:gap-y-20 md:gap-5 lg:gap-16">
              <div className="max-md:col-span-full max-lg:col-span-7 lg:col-span-8 max-md:order-2 max-w-[793px] space-y-14 md:space-y-[70px]">
                {blogList.map((data, index) => (
                  <article
                    data-ns-animate
                    data-delay="0.3"
                    className="group"
                    key={index}
                  >
                    <div className="bg-background-2  rounded-[20px] relative overflow-hidden scale-100 hover:scale-[102%] transition-transform duration-500 hover:transition-transform hover:duration-500">
                      <div className="grid grid-cols-2 max-lg:grid-cols-1 gap-[26px] items-center">
                        <figure className="lg:max-w-[380px] lg:max-h-[370px]">
                          <img
                            src={data.image}
                            alt="blog image"
                            className="w-full object-cover rounded-[20px]"
                          />
                        </figure>

                        {/* <!-- Blog Content --> */}
                        <div className="max-lg:pl-4 pr-8 sm:py-8 py-5">
                          <div className="flex items-center gap-2 mb-8">
                            {data.tags.map((datum, idx) => (
                              <span
                                key={idx}
                                className="badge badge-white font-medium "
                                aria-label="Article category"
                              >
                                {datum}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center gap-4 mb-3">
                            <time
                              className="flex items-center gap-2 text-tagline-2 font-medium text-secondary/60 "
                              dateTime="2025-05-14"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <g clip-path="url(#clip0_3920_8875)">
                                  <path
                                    d="M14.1641 2.49992H17.4974C17.7184 2.49992 17.9304 2.58772 18.0866 2.744C18.2429 2.90028 18.3307 3.11224 18.3307 3.33325V16.6666C18.3307 16.8876 18.2429 17.0996 18.0866 17.2558C17.9304 17.4121 17.7184 17.4999 17.4974 17.4999H2.4974C2.27638 17.4999 2.06442 17.4121 1.90814 17.2558C1.75186 17.0996 1.66406 16.8876 1.66406 16.6666V3.33325C1.66406 3.11224 1.75186 2.90028 1.90814 2.744C2.06442 2.58772 2.27638 2.49992 2.4974 2.49992H5.83073V0.833252H7.4974V2.49992H12.4974V0.833252H14.1641V2.49992ZM16.6641 9.16658H3.33073V15.8332H16.6641V9.16658ZM12.4974 4.16658H7.4974V5.83325H5.83073V4.16658H3.33073V7.49992H16.6641V4.16658H14.1641V5.83325H12.4974V4.16658ZM4.9974 10.8333H6.66406V12.4999H4.9974V10.8333ZM9.16406 10.8333H10.8307V12.4999H9.16406V10.8333ZM13.3307 10.8333H14.9974V12.4999H13.3307V10.8333Z"
                                    className="fill-secondary "
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_3920_8875">
                                    <rect width="20" height="20" fill="white" />
                                  </clipPath>
                                </defs>
                              </svg>
                              {data.date}
                            </time>

                            <div
                              aria-hidden="true"
                              className="w-px inline-block h-5 bg-stroke-2 "
                            ></div>

                            <time
                              className="flex items-center gap-2 text-tagline-2 font-medium text-secondary/60 "
                              dateTime="PT1M"
                            >
                              <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                viewBox="0 0 20 20"
                                fill="none"
                              >
                                <g clip-path="url(#clip0_3920_8882_fixed)">
                                  <path
                                    d="M14.6813 4.97325L15.8921 3.76242L17.0705 4.94075L15.8596 6.15158C17.0561 7.64922 17.6337 9.54815 17.4739 11.4584C17.314 13.3686 16.4288 15.1451 15.0001 16.423C13.5713 17.701 11.7074 18.3833 9.7913 18.33C7.87515 18.2766 6.05215 17.4916 4.6967 16.1362C3.34125 14.7807 2.55625 12.9577 2.50291 11.0416C2.44957 9.12545 3.13193 7.2616 4.40987 5.83284C5.68781 4.40409 7.46432 3.51888 9.37453 3.35902C11.2847 3.19916 13.1837 3.77678 14.6813 4.97325ZM9.99964 16.6666C10.7657 16.6666 11.5242 16.5157 12.232 16.2225C12.9397 15.9294 13.5828 15.4997 14.1244 14.958C14.6661 14.4164 15.0958 13.7733 15.3889 13.0656C15.6821 12.3578 15.833 11.5993 15.833 10.8333C15.833 10.0672 15.6821 9.30866 15.3889 8.60093C15.0958 7.8932 14.6661 7.25014 14.1244 6.70846C13.5828 6.16679 12.9397 5.73711 12.232 5.44395C11.5242 5.1508 10.7657 4.99992 9.99964 4.99992C8.45255 4.99992 6.96881 5.6145 5.87485 6.70846C4.78089 7.80242 4.16631 9.28615 4.16631 10.8333C4.16631 12.3803 4.78089 13.8641 5.87485 14.958C6.96881 16.052 8.45255 16.6666 9.99964 16.6666ZM9.16631 6.66658H10.833V11.6666H9.16631V6.66658ZM6.66631 0.833252H13.333V2.49992H6.66631V0.833252Z"
                                    className="fill-secondary "
                                  />
                                </g>
                                <defs>
                                  <clipPath id="clip0_3920_8882_fixed">
                                    <rect width="20" height="20" fill="white" />
                                  </clipPath>
                                </defs>
                              </svg>
                              4 min
                            </time>
                          </div>

                          <h3 className="font-normal sm:text-heading-5 text-tagline-1 line-clamp-2 mb-4">
                            <a
                              href={"/resources/blogs" + data.route}
                              aria-label="Read full article about electronic prescription in finance sector"
                            >
                              {data.title}
                            </a>
                          </h3>

                          <div className="md:text-left text-center">
                            <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                              <a
                                href={"/resources/blogs" + data.route}
                                className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                              >
                                <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                                  Read more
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
                  </article>
                ))}
              </div>

              {/* <!-- Blog List Sidebar --> */}
              <div
                data-ns-animate
                data-delay="0.3"
                className="max-md:col-span-full max-lg:col-span-5 lg:col-span-4 max-md:order-1 blog-item bg-background-2  rounded-[20px] shadow-1 self-start space-y-[52px] max-w-full md:max-w-[410px] px-8 py-[44px]"
              >
                <form
                  action="#"
                  method="post"
                  role="search"
                  aria-label="Search articles"
                  className="flex items-center justify-start gap-3 relative"
                >
                  <input
                    type="search"
                    name="search"
                    id="searchArticles"
                    placeholder="Search articles"
                    required
                    aria-label="Search articles"
                    className="px-[18px] h-11 py-3 placeholder:text-secondary/60 rounded-[360px] focus:outline-1 focus:outline-primary-500 font-normal border placeholder:font-normal border-stroke-3   bg-background-1  shadow-1 max-md:max-w-full w-full "
                  />
                  <button
                    type="submit"
                    aria-label="Submit search"
                    className="absolute right-4 top-1/2 cursor-pointer -translate-y-1/2"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="25"
                      height="24"
                      viewBox="0 0 25 24"
                      fill="none"
                    >
                      <path
                        d="M11.3404 18.6798C15.6446 18.6798 19.1339 15.1905 19.1339 10.8863C19.1339 6.58205 15.6446 3.09277 11.3404 3.09277C7.03615 3.09277 3.54688 6.58205 3.54688 10.8863C3.54688 15.1905 7.03615 18.6798 11.3404 18.6798Z"
                        className="stroke-secondary "
                        strokeLinecap="round"
                        stroke-linejoin="round"
                      />
                      <path
                        d="M16.8516 16.3975L21.3607 20.9066"
                        className="stroke-secondary "
                        strokeLinecap="round"
                        stroke-linejoin="round"
                      />
                    </svg>
                  </button>
                </form>

                <div>
                  <h3 className="text-heading-5">Categories</h3>
                  <div className="space-y-2 mt-2.5">
                    <a
                      href="#"
                      className="flex items-center justify-between py-1.5 text-tagline-1 text-primary-500 transition-colors duration-300"
                    >
                      <span>Category 1</span>
                      <span>(02)</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center justify-between py-1.5 text-tagline-1 hover:text-primary-500 transition-colors duration-300 "
                    >
                      <span>Category 2</span>
                      <span>(02)</span>
                    </a>
                    <a
                      href="#"
                      className="flex items-center justify-between py-1.5 text-tagline-1 hover:text-primary-500 transition-colors duration-300 "
                    >
                      <span>Category 3</span>
                      <span>(01)</span>
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-heading-5">Recent articles</h3>
                  <div className="space-y-5 mt-6">
                    {blogList
                      .slice(-3)
                      .reverse()
                      .map((data, index) => (
                        <div className="flex items-center gap-4" key={index}>
                          <figure className="max-w-[102px] w-full max-h-[77px] overflow-hidden rounded-[5px] flex-shrink-0">
                            <img
                              src={data.image}
                              alt="blog image"
                              className="w-full object-cover"
                            />
                          </figure>
                          <div className="space-y-1 flex-1">
                            <h4 className="text-tagline-1">
                              <a href={"/resources/blogs" + data.route}>
                                {" "}
                                {data.title}
                              </a>
                            </h4>

                            <p className="text-tagline-3">{data.date}</p>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-heading-5">Tags</h3>
                  <div className="flex flex-wrap gap-4 mt-6">
                    <a href="#">
                      <span className="badge badge-white font-medium   ">
                        Tag 1
                      </span>
                    </a>
                    <a href="#">
                      <span className="badge badge-white font-medium   ">
                        Tag 2
                      </span>
                    </a>
                    <a href="#">
                      <span className="badge badge-white font-medium   ">
                        Tag 3
                      </span>
                    </a>
                  </div>
                </div>

                <div>
                  <h3 className="text-heading-5">Past records</h3>
                  <div className="space-y-2 mt-2.5">
                    <a
                      href="# "
                      className="flex items-center justify-between py-1.5 text-tagline-1 hover:text-primary-500  transition-colors duration-300"
                    >
                      <span>January 2026</span>
                      <span>(05)</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

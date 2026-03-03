type ResourceHubContent = {
  heading: string;
  headingEmphasis: string;
  description: string;
  items: Array<{
    title: string;
    description: string;
    image: string;
    href: string;
  }>;
};

const defaultContent: ResourceHubContent = {
  heading: "Our",
  headingEmphasis: "ResourceHub",
  description:
    "Explore leadership insights, frameworks, and action-oriented content.",
  items: [
    {
      title: "Blogs",
      description: "Insights, tips, and product updates",
      image: "/images/navimages/blogs.jpg",
      href: "/resources?id=blogs",
    },
    {
      title: "Whitepapers",
      description: "In Depth Reports",
      image: "/images/navimages/whitepapers.jpg",
      href: "/resources?id=whitepapers",
    },
    {
      title: "News and Events",
      description: "Day to Day News about Efforti",
      image: "/images/navimages/news-and-events.jpg",
      href: "/resources?id=news-and-events",
    },
    {
      title: "Brochures",
      description: "Deeper research and technical briefs",
      image: "/images/navimages/brochure.jpg",
      href: "/resources?id=all",
    },
  ],
};

const ResourceHub = ({
  content = defaultContent,
}: {
  content?: ResourceHubContent;
}) => {
  const resourceMenuCards = content.items;

  return (
    //          <!-- =========================
    // Services section
    // ===========================-->
    <section className="xl:pt-10 md:pt-10 sm:pt-10 pt-10">
      <div className="main-container">
        <div className="text-center space-y-5 mb-[70px]">
          <div className="space-y-3">
            <h2
              data-ns-animate
              data-delay="0.3"
              className="max-w-[878px] mx-auto"
            >
              {content.heading}{" "}
              <span className="text-gradient-strong">
                {content.headingEmphasis}
              </span>
            </h2>
            <p
              data-ns-animate
              data-delay="0.4"
              className="max-w-[700px] mx-auto"
            >
              {content.description}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-12 max-sm:gap-y-8 sm:gap-5 md:gap-8">
          {resourceMenuCards.map((data, index) => (
            <div
              key={index}
              data-ns-animate
              data-delay={(0.1 + index * 0.1).toFixed(1)}
              className="col-span-12 lg:col-span-6"
            >
              <figure className="space-y-6">
                <div className="relative w-full rounded-[20px] overflow-hidden group cursor-pointer border border-gray-300">
                  <img
                    src={data.image}
                    className="w-full h-[full] object-cover rounded-[20px] transition-transform duration-500 group-hover:scale-110"
                    alt="portfolio"
                  />
                  {/* <!-- Black Overlay --> */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 ease-in-out"></div>
                  <div className="group-hover:opacity-100 group-hover:scale-110 group-hover:-translate-y-1/2 opacity-0 scale-95 -translate-y-[calc(50%-8px)] transition-all duration-500 ease-out absolute top-1/2 left-1/2 -translate-x-1/2">
                    <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                      <a
                        href={data.href}
                        className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-lg-v2 bg-[#ffffff] group-hover/btn-v2:btn-secondary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                      >
                        <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                          View details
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
                <div className=" gap-2 md:gap-4 md:justify-between">
                  <h3 className="text-heading-6 sm:text-heading-5">
                    {data.title}
                  </h3>
                  <p className="max-w-[287px] text-left ">{data.description}</p>
                </div>
              </figure>
            </div>
          ))}
        </div>
        {/* <div className="grid grid-cols-3 gap-8"> */}
        {/* <!-- Position 1--> */}
        {/* {resourceMenuCards.map((data, index) => (
            <div data-ns-animate data-delay="0.3" key={index}>
              <div className="bg-background-1 space-y-8 p-6 rounded-[20px] hover:scale-[100.5%] hover:shadow-md transition-all duration-[400ms]">
                <div className="mb-4">
                  <figure className="rounded-lg overflow-hidden">
                    <img
                      src={data.image}
                      alt={`${data.title} featured`}
                      className="w-full h-full object-cover rounded-lg group-hover:scale-105 transition-transform duration-500 ease-in-out"
                    />
                  </figure>
                  <h3 className="text-heading-5 mb-0 mt-3 font-normal">
                    {data.title}
                  </h3>
                  <p>{data.description}</p>
                  <div className="flex items-center gap-2 mt-3">
                    <span className="badge badge-gray-light">#newyork</span>
                    <span className="badge badge-gray-light">#fulltime</span>
                  </div>
                </div>
                <a
                  href={data.href}
                  className="text-[13px] bg-secondary text-white group group-hover:bg-primary-500 transition-all duration-500 ease-in-out ring-[6px] ring-background-12  rounded-full w-fit relative overflow-hidden flex items-center justify-center space-y-5 h-9.5 px-5 py-2"
                >
                  Read More
                  <figure className="size-4 relative items-center justify-center overflow-hidden">
                    <img
                      src="/images/icons/new-arrow-white.svg"
                      alt="new-arrow"
                      className="size-full absolute inset-0 -translate-x-6 object-cover group-hover:translate-x-1 transition-transform duration-400 ease-in-out"
                    />
                    <img
                      src="/images/icons/new-arrow-white.svg"
                      alt="new-arrow"
                      className="size-full object-cover group-hover:translate-x-6 transition-transform duration-400 ease-in-out"
                    />
                  </figure>
                </a>
              </div>
            </div>
          ))} */}
      </div>
    </section>
  );
};
export default ResourceHub;

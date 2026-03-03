import type { Metadata } from "next";
import { type ResourceItem } from "@/sections/resources/AllResources";
import { BookIcon, ClockIcon } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Thank You | Efforti",
  description:
    "Your resource is ready. While you wait, explore how Efforti can unlock measurable leadership impact for your organization.",
  openGraph: {
    title: "Thank You | Efforti",
    description:
      "Your resource is ready. While you wait, explore how Efforti can unlock measurable leadership impact for your organization.",
    type: "website",
    url: "https://www.efforti.com/thank-you",
  },
  twitter: {
    card: "summary_large_image",
    title: "Thank You | Efforti",
    description:
      "Your resource is ready. While you wait, explore how Efforti can unlock measurable leadership impact for your organization.",
  },
};

export default function Home() {
  const ResourceCard = ({ item }: { item: ResourceItem }) => (
    <Link href={item.href} className="group block h-full">
      <article
        className={`bg-white rounded-[20px] overflow-hidden border border-stroke-4 max-w-[500px] mx-auto md:mx-0 md:max-w-full transition-shadow duration-300 group-hover:shadow-lg ${
          item.cardClassName || ""
        }`}
      >
        <figure>
          <img
            src={item.imageSrc}
            alt={item.imageAlt}
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </figure>
        <div className="p-6 space-y-6">
          <div className="flex items-center xl:gap-6 gap-3.5">
            <span
              // data-ns-animate
              // data-delay="0.1"
              className="badge "
              style={{
                background: "#ffffff",
                border: "2px solid #343434",
                fontWeight: "500",
              }}
            >
              {item.category}
            </span>
            {item.timeLabel && (
              <span className="flex items-center gap-1">
                <ClockIcon />
                <span className="text-tagline-3 font-normal text-secondary  whitespace-nowrap">
                  {item.timeLabel}
                </span>
              </span>
            )}
            {item.readLabel && (
              <span className="flex items-center gap-1">
                <BookIcon />
                <span className="text-tagline-3 font-normal text-secondary  whitespace-nowrap">
                  {item.readLabel}
                </span>
              </span>
            )}
          </div>
          <div className="space-y-2">
            <p className="xl:text-heading-5 text-heading-6 text-secondary ">
              {item.title}
            </p>
            <p className="line-clamp-2">{item.description}</p>
          </div>
        </div>
      </article>
    </Link>
  );

  const resourceItems: ResourceItem[] = [
    {
      id: "how_business_owners_can",
      title: "How Business Owners Can Lead Without Micromanaging in 2026",
      description:
        "Leading without micromanaging is becoming a critical leadership skill for business owners in..",
      imageSrc: "/images/blogs-big/how_business_owners_can.jpg",
      imageAlt: "how_business_owners_can",
      category: "Blogs",
      href: "/resources/blogs/how-to-lead-without-micromanaging",
      timeLabel: "01.01.2026",
      readLabel: "5 mins",
    },
    {
      id: "why_business_owners_stay",
      title: "Why Business Owners Stay Busy but Still Don’t Feel in Control",
      description:
        "Why Business Owners Stay Busy but Still Don’t Feel in Control",
      imageSrc: "/images/blogs-big/why_business_owners_stay.jpg",
      imageAlt: "why_business_owners_stay",
      category: "Blogs",
      href: "/resources/blogs/business-owners-busy-not-in-control",
      timeLabel: "03.01.2026",
      readLabel: "5 mins",
    },

    {
      id: "hidden_cost_of_ambiguity",
      title: "The Hidden Cost of Ambiguity Leaders Rarely See",
      description: "The Hidden Cost of Ambiguity Leaders Rarely See...",
      imageSrc: "/images/blogs-big/hidden_cost_of_ambiguity.jpg",
      imageAlt: "hidden_cost_of_ambiguity",
      category: "Blogs",
      href: "/resources/blogs/hidden-cost-of-ambiguity-leadership",
      timeLabel: "05.01.2026",
      readLabel: "5 mins",
    },
  ];
  return (
    <>
      {/* //              <!-- =========================
    // Hero section
    // ===========================--> */}
      <section className="hero-section pt-[90px] xl:pb-[100px]">
        <div className="2xl:max-w-[1440px] xl:max-w-[1240px] lg:max-w-[980px] md:max-w-[700px] max-w-[600px] mx-auto overflow-hidden">
          <div className="mx-4 my-10 md:pt-[150px] pt-[100px] pb-[100px] relative z-10 mt-4 rounded-4xl bg-background-4  sm:border-[10px] border-white  overflow-hidden">
            {/* <!-- bg gradient img  --> */}
            <figure
              data-ns-animate
              data-delay="0.1"
              data-instant
              data-offset="200"
              data-direction="up"
              className="absolute xl:size-[1434px] sm:size-[1000px] overflow-hidden lg:top-[-584px] xl:right-[-600px] sm:right-[-466px] xl:top-[-900px] sm:top-[-611px] size-[600px] top-[-350px] right-[-300px] pointer-events-none select-none"
            >
              <img
                src="/images/ns-img-501.png"
                alt="hero-bg-gradient"
                className="size-full object-cover"
              />
            </figure>
            <figure
              data-ns-animate
              data-delay="0.15"
              data-instant
              data-offset="200"
              data-direction="up"
              className="absolute xl:size-[1434px] sm:size-[1000px] overflow-hidden lg:bottom-[-584px] xl:left-[-600px] sm:left-[-466px] xl:bottom-[-900px] sm:bottom-[-611px] size-[600px] bottom-[-350px] left-[-300px] pointer-events-none select-none"
            >
              <img
                src="/images/ns-img-501.png"
                alt="hero-bg-gradient"
                className="size-full object-cover"
              />
            </figure>

            <div className="text-center space-y-5 md:mb-14 sm:mb-10 mb-8">
              <div className="space-y-3">
                <h2
                  data-ns-animate
                  data-delay="0.2"
                  className="xl:max-w-[902px] md:max-w-[600px] sm:max-w-[450px] max-w-[350px] mx-auto"
                >
                  Thanks for your request.
                </h2>
                <h2
                  data-ns-animate
                  data-delay="0.2"
                  className="xl:max-w-[902px] md:max-w-[600px] sm:max-w-[450px] max-w-[350px] mx-auto"
                >
                  Your download will arrive in your inbox shortly.
                </h2>
              </div>
            </div>

            <div
              data-ns-animate
              data-delay="0.5"
              className="mx-auto text-center"
            >
              <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                <a
                  href={"/pdf/leadership_clarity_index_report.pdf"}
                  className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                >
                  <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                    Read now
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
            <div className="absolute lg:-bottom-[53%] sm:-bottom-[40%] bottom-[5%] -z-10 left-1/2 -translate-x-1/2 xl:max-w-[1020px] lg:max-w-[800px] sm:max-w-[600px] min-[425px]:max-w-[400px] max-w-[340px] mx-auto">
              <div
                data-ns-animate
                data-delay="0.6"
                data-instant
                className="xl:size-[1020px] lg:size-[850px] sm:size-[600px] min-[425px]:size-[400px] size-[300px] rounded-full border border-[#DCD4FF] bg-[#ece8ff]/30   flex items-center justify-center"
              >
                <div
                  data-ns-animate
                  data-delay="0.7"
                  data-instant
                  className="xl:size-[857px] lg:size-[700px] sm:size-[500px] min-[425px]:size-[300px] size-[260px] rounded-full border border-[#DCD4FF] bg-[#ece8ff]/30   flex items-center justify-center"
                >
                  <div
                    data-ns-animate
                    data-delay="0.8"
                    data-instant
                    className="xl:size-[693px] lg:size-[550px] sm:size-[400px] min-[425px]:size-[300px] size-[200px] rounded-full border border-[#DCD4FF] bg-[#ece8ff]/30 flex items-center justify-center"
                  >
                    <div
                      data-ns-animate
                      data-delay="0.9"
                      data-instant
                      className="xl:size-[530px] lg:size-[400px] sm:size-[300px] min-[425px]:size-[200px] size-[140px] rounded-full border border-[#DCD4FF] bg-[#ece8ff]/30 flex items-center justify-center"
                    ></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* <!-- =========================
Feature section
===========================--> */}
      <section className="bg-background-2  md:pt-[100px] pt-[50px] md:pb-[100px] pb-[50px] ">
        <div className="main-container">
          <div className="text-center space-y-5 mb-[35px] md:mb-[70px] max-w-[600px] mx-auto">
            <div className="space-y-3">
              <h2 data-ns-animate data-delay="0.2" className="">
                More Resources and Insights for your Team
              </h2>
            </div>
          </div>
          <div className="grid grid-cols-12 sm:gap-5 md:gap-8 gap-y-6 md:mt-20">
            {resourceItems.map((item) => (
              <div
                key={item.id || item.title}
                className="col-span-12 sm:col-span-6 lg:col-span-4"
              >
                <ResourceCard item={item} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className=" overflow-hidden py-10 md:py-20">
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
                  <h3 data-ns-animate data-delay="0.3" className="text-black">
                    Experience clarity without micromanagement
                  </h3>
                  <p className="line-clamp-2">
                    Efforti can help. Start your free trial today.
                  </p>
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
                        href="/contact/book-demo"
                        className="inline-flex items-center justify-center rounded-full cursor-pointer gap-1.5 btn-xl-v2 btn-secondary-v2 group-hover/btn-v2:btn-primary-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto"
                      >
                        <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                          Try for Free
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
                        src="/images/sb/playbook/5.jpg"
                        alt="Team collaborating"
                        className="w-full h-full object-cover"
                      />
                    </figure>
                    <figure className="aspect-[3/4] rounded-lg overflow-hidden hidden md:block shadow-md">
                      <img
                        src="/images/sb/playbook/4.jpg"
                        alt="Smiling person on phone"
                        className="w-full h-full object-cover"
                      />
                    </figure>
                    <figure className="aspect-[4/3] rounded-lg overflow-hidden hidden md:block shadow-md">
                      <img
                        src="/images/sb/playbook/6.jpg"
                        alt="Person using phone outdoors"
                        className="w-full h-full object-cover"
                      />
                    </figure>
                  </div>

                  {/* Desktop clustered layout */}
                  <div className="hidden md:flex gap-4">
                    <div data-ns-animate data-delay="0.2" className="space-y-3">
                      <figure className="mt-28 h-[200px] w-[160px] rounded-lg overflow-hidden shadow-lg">
                        <img
                          src="/images/sb/playbook/4.jpg"
                          alt="Smiling person on phone"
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
                            src="/images/sb/playbook/5.jpg"
                            alt="Team collaborating"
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
                            src="/images/sb/playbook/6.jpg"
                            alt="Person using phone outdoors"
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
}

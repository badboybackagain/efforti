"use client";

import { useState } from "react";

export default function FaqSection() {
  const faqs = [
    {
      question: "Do I need to replace my existing tools?",
      answer:
        "No. Efforti integrates with Jira, Slack, Teams, Google Workspace, Notion, and more.",
    },
    {
      question: "Is onboarding complex?",
      answer: "Not at all. Teams typically go live within 48 hours.",
    },
    {
      question: "Can I upgrade or change plans later?",
      answer: "Yes. Plans scale as your organization grows.",
    },
    {
      question: "Do you offer discounts for annual billing?",
      answer:
        "Yes — volume and annual discounts are available for Growth and Enterprise.",
    },
    {
      question: "Is my data secure?",
      answer:
        "Efforti follows ISO standards, SOC2-inspired controls, and GDPR compliance.",
    },
  ];
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* <!-- =========================
FAQ section
===========================--> */}
      <section className="bg-background-3  pb-28 pt-14 md:pb-32 md:pt-16 lg:pb-44 lg:pt-[88px] xl:pb-[200px] xl:pt-[100px] overflow-hidden">
        <div className="main-container">
          <div className="flex flex-col lg:flex-row items-center justify-center lg:justify-between">
            <div className="space-y-10 lg:space-y-14 flex-1">
              <div className="space-y-3.5 md:space-y-5">
                {/* <span
                  data-ns-animate
                  data-delay="0.2"
                  className="badge badge-green"
                >
                  FAQ
                </span> */}
                <h2
                  data-ns-animate
                  data-delay="0.3"
                  className="text-secondary  max-w-full"
                  id="faq-heading"
                >
                  Frequently Asked
                  <span className="text-gradient-strong"> Questions</span>
                </h2>
              </div>

              {/* <!-- faq  --> */}
              <div className="accordion max-w-[576px] w-full space-y-2">
                {faqs.map((faq, index) => {
                  const isOpen = openIndex === index;
                  return (
                  <div
                    key={faq.question}
                    className={`accordion-item ${
                      isOpen ? "active-accordion " : ""
                    }bg-background-1 w-full  rounded-[20px] px-6`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`pricing-faq-${index}`}
                      className="flex items-center cursor-pointer justify-between pt-6 pb-6 w-full accordion-action"
                      onClick={() =>
                        setOpenIndex((prev) => (prev === index ? null : index))
                      }
                    >
                      <span className="flex-1 text-left text-tagline-1 font-medium text-secondary ">
                        {faq.question}
                      </span>
                      {/* <!-- =========================
Accordian Icon
===========================--> */}
                      <span className="sm:ml-auto ml-2.5 block accordion-arrow">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                          width="16"
                          height="16"
                          className={`transition-transform duration-300 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        >
                          <path
                            strokeOpacity="0.8"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="m19.5 8.25-7.5 7.5-7.5-7.5"
                            className="stroke-secondary "
                          />
                        </svg>
                      </span>
                    </button>
                    <div
                      id={`pricing-faq-${index}`}
                      className={`accordion-content ${
                        isOpen ? "block" : "hidden"
                      }`}
                    >
                      <div className="border-t  border-t-stroke-3 pt-6 pb-6">
                        <p>{faq.answer}</p>
                      </div>
                    </div>
                  </div>
                  );
                })}
              </div>
            </div>

            {/* <!-- faq image --> */}
            <figure
              data-ns-animate
              data-delay="0.4"
              data-duration="1"
              data-offset="70"
              className="relative flex-1 flex justify-end"
            >
              <img
                src="/images/ns-img-111.png"
                alt="Business agency services illustration"
              />

              <div className="absolute bottom-9 right-[7%]">
                <article
                  data-ns-animate
                  data-animation-type="from"
                  data-direction="right"
                  data-offset="50"
                  data-rotation="14"
                  data-duration="1"
                  data-delay="0.5"
                  className="relative"
                >
                  <div className="min-h-[188px] shadow-4 max-h-[188px] max-w-[250px] md:max-w-[302px] min-w-[250px] md:min-w-[302px] bg-background-1  rounded-xl border border-dashed border-stroke-1 "></div>

                  <div className="space-y-4 absolute inset-0 max-w-[250px] md:max-w-[302px] min-w-[250px] md:min-w-[302px] min-h-[188px] max-h-[188px] bg-background-1  shadow-4 rounded-xl p-6 -rotate-[10deg]">
                    <div>
                      <h2 className="text-xl font-normal leading-[1.5]">
                        E-learning website
                      </h2>
                      <p className="flex items-center gap-1 text-tagline-3">
                        <span aria-hidden="true">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            width="19"
                            height="19"
                            viewBox="0 0 19 19"
                            fill="none"
                          >
                            <path
                              d="M10.727 15.2367C13.9904 14.6613 16.1694 11.5494 15.594 8.28601C15.0185 5.02264 11.9066 2.84363 8.64322 3.41905C5.37986 3.99447 3.20084 7.10642 3.77626 10.3698C4.35168 13.6332 7.46363 15.8122 10.727 15.2367Z"
                              className="stroke-secondary "
                              strokeMiterlimit="10"
                            />
                            <path
                              d="M9.07812 5.87891L9.68589 9.32573L13.1327 8.71796"
                              className="stroke-secondary "
                              stroke-linecap="round"
                              stroke-linejoin="round"
                            />
                          </svg>
                        </span>
                        15 january 2025
                      </p>
                    </div>
                    <div>
                      <a
                        href="#"
                        className="px-4 py-1 rounded-[4px] text-tagline-3 bg-ns-yellow"
                        aria-label="View design category"
                      >
                        Design
                      </a>
                    </div>
                    <div className="flex items-center justify-between">
                      <div
                        className="flex -space-x-1 cursor-pointer"
                        role="list"
                        aria-label="Team members"
                      >
                        {/* <img
                          className="inline-block size-6 object-cover object-center rounded-full ring-[3px] ring-white bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]"
                          src="./images/ns-avatar-9.png"
                          alt="Team member 1"
                        />
                        <img
                          className="inline-block size-6 obje rounded-full ring-[3px] ring-white bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]"
                          src="./images/ns-avatar-10.png"
                          alt="Team member 2"
                        />
                        <img
                          className="inline-block size-6 obje rounded-full relative z-0 ring-[3px] ring-white bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]"
                          src="./images/ns-avatar-11.png"
                          alt="Team member 3"
                        /> */}
                      </div>
                      <div className="flex items-center gap-3">
                        <p className="flex items-center gap-1">
                          <span aria-hidden="true">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M3.49219 15.0195C3.49219 13.605 4.05409 12.2485 5.05428 11.2483C6.05448 10.2481 7.41103 9.6862 8.82552 9.6862C10.24 9.6862 11.5966 10.2481 12.5968 11.2483C13.597 12.2485 14.1589 13.605 14.1589 15.0195L12.8255 15.0195C12.8255 13.9587 12.4041 12.9412 11.6539 12.1911C10.9038 11.441 9.88639 11.0195 8.82552 11.0195C7.76465 11.0195 6.74724 11.441 5.99709 12.1911C5.24695 12.9412 4.82552 13.9587 4.82552 15.0195L3.49219 15.0195ZM8.82552 9.01953C6.61552 9.01953 4.82552 7.22953 4.82552 5.01953C4.82552 2.80953 6.61552 1.01953 8.82552 1.01953C11.0355 1.01953 12.8255 2.80953 12.8255 5.01953C12.8255 7.22953 11.0355 9.01953 8.82552 9.01953ZM8.82552 7.6862C10.2989 7.6862 11.4922 6.49286 11.4922 5.01953C11.4922 3.5462 10.2989 2.35286 8.82552 2.35286C7.35219 2.35286 6.15885 3.5462 6.15885 5.01953C6.15885 6.49286 7.35219 7.6862 8.82552 7.6862Z"
                                className="fill-[#09121F] "
                              />
                            </svg>
                          </span>
                          <span className="text-tagline-3 text-secondary/60 ">
                            5
                          </span>
                        </p>
                        <p className="flex items-center gap-1">
                          <span aria-hidden="true">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="17"
                              height="17"
                              viewBox="0 0 17 17"
                              fill="none"
                            >
                              <path
                                d="M2.16406 6.34952C2.16371 5.82432 2.26696 5.30421 2.46791 4.81898C2.66885 4.33374 2.96354 3.89291 3.3351 3.52172C3.70665 3.15054 4.14778 2.85629 4.63322 2.65583C5.11865 2.45538 5.63887 2.35264 6.16406 2.35352L11.4974 2.35352C13.7061 2.35352 15.4974 4.15019 15.4974 6.34952L15.4974 14.3535L6.16406 14.3535C3.9554 14.3535 2.16406 12.5569 2.16406 10.3575L2.16406 6.34952ZM14.1641 13.0202L14.1641 6.34952C14.1623 5.64319 13.8807 4.96635 13.3808 4.46727C12.881 3.96819 12.2037 3.68756 11.4974 3.68685L6.16406 3.68685C5.81396 3.68598 5.46713 3.75422 5.14346 3.88767C4.81979 4.02112 4.52565 4.21716 4.2779 4.46453C4.03016 4.7119 3.83368 5.00575 3.69975 5.32922C3.56581 5.65269 3.49704 5.99942 3.4974 6.34952L3.4974 10.3575C3.49916 11.0639 3.78081 11.7407 4.28064 12.2398C4.78046 12.7389 5.45773 13.0195 6.16406 13.0202L14.1641 13.0202ZM10.1641 7.68685L11.4974 7.68685L11.4974 9.02019L10.1641 9.02019L10.1641 7.68685ZM6.16406 7.68685L7.4974 7.68685L7.4974 9.02019L6.16406 9.02019L6.16406 7.68685Z"
                                className="fill-[#09121F] "
                              />
                            </svg>
                          </span>
                          <span className="text-tagline-3 text-secondary/60 ">
                            7
                          </span>
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              </div>
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}

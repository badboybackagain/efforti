"use client";

import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionLTRProps = {
  faqs: FaqItem[];
};

export default function FaqSectionLTR({ faqs }: FaqSectionLTRProps) {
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
                  Common questions leaders ask{" "}
                  <span className="text-gradient-strong">before the demo</span>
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
                      aria-controls={`faq-${index}`}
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
                      id={`faq-${index}`}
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

            <figure
              data-ns-animate
              data-delay="0.4"
              data-duration="1"
              data-offset="70"
              className="relative flex-1 flex justify-end"
            >
              <img
                src="/images/faq.png"
                className="rounded-[20px]"
                alt="Business agency services illustration"
              />
            </figure>
          </div>
        </div>
      </section>
    </>
  );
}

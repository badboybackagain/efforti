"use client";

import { useState } from "react";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqSectionFullWidthProps = {
  faqs: FaqItem[];
};

export default function FaqSectionFullWidth({
  faqs,
}: FaqSectionFullWidthProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <>
      {/* <!-- =========================
FAQ section
===========================--> */}
      <section className="pt-16 md:pt-20 lg:pt-[90px] xl:pt-[100px] pb-16 md:pb-20 lg:pb-[90px] xl:pb-[100px]">
        <div className="main-container">
          <div className="text-center space-y-5 max-w-[620px] mx-auto mb-[70px]">
            {/* <span data-ns-animate data-delay="0.2" className="badge badge-cyan">
              FAQ
            </span> */}
            <div className="space-y-3">
              <h2 data-ns-animate data-delay="0.3" className="">
                Commonly asked
                <span className="text-gradient-strong"> Questions</span>
              </h2>
              {/* <p data-ns-animate data-delay="0.4">
                By offering concise and informative responses, this section
                helps users find solutions without the need to contact customer
                support, saving time
              </p> */}
            </div>
          </div>
          <div
            data-ns-animate
            data-delay="0.5"
            className="accordion max-w-[770px] mx-auto space-y-4"
          >
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
              <div
                key={faq.question}
                className={`accordion-item ${
                  isOpen ? "active-accordion" : ""
                } bg-background-1  rounded-[20px] px-6 md:px-8`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-full-${idx}`}
                  className="accordion-action flex items-center cursor-pointer justify-between py-6 md:py-8 w-full"
                  onClick={() =>
                    setOpenIndex((prev) => (prev === idx ? null : idx))
                  }
                >
                  <span className="flex-1 text-left lg:text-heading-6 text-tagline-1 font-normal text-secondary ">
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
                  id={`faq-full-${idx}`}
                  className={`accordion-content ${
                    isOpen ? "block" : "hidden"
                  }`}
                >
                  <div className="border-t border-t-stroke-2  pt-6 pb-8">
                    <p>{faq.answer}</p>
                  </div>
                </div>
              </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

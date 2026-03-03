"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const TESTIMONIALS = [
  {
    image: "/images/persona/1.png",
    position: "CEO",
    company: "SaaS Company (150+ employees)",
    title: "Efforti gave us visibility we didn’t know we were missing.",
    desc: "We finally have a clear view of what’s moving, what’s stuck, and where leadership attention is actually needed. It’s reduced unnecessary follow-ups and helped us focus on decisions that move the business forward.",
  },
  {
    image: "/images/persona/3.png",
    position: "VP Delivery",
    company: "IT Services Firm",
    title: "This is the first tool that understands how execution really breaks.",
    desc: "Risks now surface early instead of during escalation calls. Efforti has helped us bring structure to chaos without adding process overhead.",
  },
  {
    image: "/images/persona/4.png",
    position: "Senior Product Manager",
    company: "B2B Platform",
    title: "Efforti doesn’t just track work it explains it.",
    desc: "Instead of manually chasing updates, I get real signals on progress, risks, and dependencies. My weekly reporting time dropped significantly.",
  },
  {
    image: "/images/persona/5.png",
    position: "Head of PMO",
    company: "Enterprise Organization",
    title: "Leadership finally sees the same reality the teams do.",
    desc: "Efforti bridges the gap between execution data and leadership expectations. Decisions are faster, reviews are calmer, and surprises are rare now.",
  },

  {
    image: "/images/persona/6.png",
    position: "Operations Lead",
    company: "Fast-Growing Startup",
    title: "We scaled without losing control.",
    desc: "As teams grew, coordination became harder. Efforti helped us maintain clarity across projects without increasing meetings or manual reporting.",
  },
];

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const totalTestimonials = TESTIMONIALS.length;
  const activeTestimonial =
    TESTIMONIALS[activeIndex % totalTestimonials] || TESTIMONIALS[0];

  useEffect(() => {
    if (totalTestimonials <= 1) return;
    const intervalId = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalTestimonials);
    }, 4000);

    return () => window.clearInterval(intervalId);
  }, [totalTestimonials]);
  const topRowData = TESTIMONIALS.slice(0, 3);
  const bottomRowData = TESTIMONIALS.slice(3);
  return (
    <section
      className="sm:pt-14 pt-10 md:pt-16 lg:pt-[88px] xl:pt-[100px] pb-20 bg-background-2"
      aria-label="Customer testimonials"
    >
      <div className="main-container">
        <div className="text-center mb-14 md:mb-[70px]">
          <h2
            data-ns-animate
            data-delay="0.2"
            className="max-w-[800px] mx-auto"
          >
            <span className="text-gradient-strong">Trusted by Leaders</span> Who
            Care About Execution
          </h2>
          <p
            data-ns-animate
            data-delay="0.3"
            className="text-secondary mt-8 max-w-[800px] mx-auto"
          >
            High-performing teams don’t need more dashboards. They need clarity,
            predictability, and fewer follow-ups.
          </p>
        </div>

        <div className="md:hidden">
          <div
            className="bg-background-4 rounded-[20px] p-3"
            aria-live="polite"
          >
            <div className="bg-white p-4 rounded-xl h-full">
              <div className="flex items-center justify-between pb-2">
                <figure className="flex items-center gap-3">
                  <Image
                    src={activeTestimonial.image}
                    className="size-11 rounded-full object-center object-cover bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]"
                    alt={`${activeTestimonial.position} avatar`}
                    width="44"
                    height="44"
                    loading="lazy"
                  />
                  <figcaption>
                    <h3 className="text-tagline-1 sm:text-lg font-medium leading-[1.5]">
                      {activeTestimonial.position}
                    </h3>
                    <p className="text-tagline-2 font-normal text-secondary/60">
                      {activeTestimonial.company}
                    </p>
                  </figcaption>
                </figure>
              </div>

              <p className="pt-4 border-t border-stroke-4">
                <b>{activeTestimonial.title}</b>
              </p>
              <p className="pt-2">{activeTestimonial.desc}</p>
            </div>
          </div>
          <div className="flex items-center justify-center gap-2 mt-4">
            {TESTIMONIALS.map((_, index) => (
              <button
                key={`testimonial-dot-${index}`}
                type="button"
                aria-label={`Show testimonial ${index + 1}`}
                onClick={() => setActiveIndex(index)}
                className={`h-2 w-2 rounded-full transition-all duration-200 ${
                  index === activeIndex ? "bg-secondary" : "bg-stroke-4"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {topRowData.map((data, index) => (
            <article
              key={index}
              data-ns-animate
              data-delay="0.3"
              className="bg-background-4 rounded-[20px] p-3"
            >
              <div className="bg-white p-4 rounded-xl h-full">
                <div className="flex items-center justify-between pb-2">
                  <figure className="flex items-center gap-3">
                    <Image
                      src={data.image}
                      className="size-11 rounded-full object-center object-cover bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]"
                      alt="Darrell Steward's avatar"
                      width="44"
                      height="44"
                      loading="lazy"
                    />
                    <figcaption>
                      <h3 className="text-tagline-1 sm:text-lg font-medium leading-[1.5]">
                        {data.position}
                      </h3>
                      <p className="text-tagline-2 font-normal text-secondary/60">
                        {data.company}
                      </p>
                    </figcaption>
                  </figure>
                </div>

                <p className="pt-4 border-t border-stroke-4">
                  <b>{data.title}</b>
                </p>
                <p className="pt-2">{data.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="hidden md:grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 mt-6 lg:w-2/3 lg:mx-auto">
          {bottomRowData.map((data, index) => (
            <article
              key={index}
              data-ns-animate
              data-delay="0.3"
              className="bg-background-4 rounded-[20px] p-3"
            >
              <div className="bg-white p-4 rounded-xl h-full">
                <div className="flex items-center justify-between pb-2">
                  <figure className="flex items-center gap-3">
                    <Image
                      src={data.image}
                      className="size-11 rounded-full object-center object-cover bg-linear-[156deg,#FFF_32.92%,#A585FF_91%]"
                      alt="Darrell Steward's avatar"
                      width="44"
                      height="44"
                      loading="lazy"
                    />
                    <figcaption>
                      <h3 className="text-tagline-1 sm:text-lg font-medium leading-[1.5]">
                        {data.position}
                      </h3>
                      <p className="text-tagline-2 font-normal text-secondary/60">
                        {data.company}
                      </p>
                    </figcaption>
                  </figure>
                </div>

                <p className="pt-4 border-t border-stroke-4">
                  <b>{data.title}</b>
                </p>
                <p className="pt-2">{data.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

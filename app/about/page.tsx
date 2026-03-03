import type { Metadata } from "next";
import { IntegrationProcessSection } from "@/sections/about/IntegrationProcessSection";
import { MissionSection } from "@/sections/about/MissionSection";

export const metadata: Metadata = {
  title: "About Efforti: The AI Leadership Assistant",
  description:
    "We transform invisible effort into measurable intelligence. Learn about our mission to bring predictive clarity to modern leadership.",
  openGraph: {
    title: "About Efforti: The AI Leadership Assistant",
    description:
      "We transform invisible effort into measurable intelligence. Learn about our mission to bring predictive clarity to modern leadership.",
    type: "website",
    url: "https://www.efforti.com/about",
  },
  twitter: {
    card: "summary_large_image",
    title: "About Efforti: The AI Leadership Assistant",
    description:
      "We transform invisible effort into measurable intelligence. Learn about our mission to bring predictive clarity to modern leadership.",
  },
};

export default function Home() {
  return (
    <>
      <MissionSection />
      <IntegrationProcessSection />

      {/* <!-- =========================
Customer feedback section
===========================--> */}
      <section className="pb-14 md:pb-16 lg:pb-[88px] xl:pb-[100px] max-xl:px-5 overflow-hidden">
        <div className="max-w-[1440px] text-center mx-auto max-sm:mx-3 rounded-4xl pt-16 lg:pt-[100px] pb-20 -z-0 bg-secondary  overflow-hidden relative">
          {/* <!-- Decorative Gradients --> */}

          <div
            className="absolute -top-[22%] sm:-top-[45%] md:-top-[80%] lg:-top-[90%] rotate-[11deg] select-none pointer-events-none -left-[40%] md:-left-[34%] w-full h-full -z-10"
            data-ns-animate
            data-delay="0.3"
            data-duration="0.4"
            data-direction="left"
            data-offset="60"
          >
            <img
              src="/images/ns-img-498.png"
              alt="Decorative mesh gradient background"
              className="scale-[60%]"
            />
          </div>

          {/* <!-- Customer Testimonial --> */}
          <article className="text-center mb-10">
            {/* <!-- Testimonial Quote --> */}
            <h2 data-ns-animate data-delay="0.3" className="text-accent">
              Trusted by <br />
              Forward-Thinking Teams
            </h2>
            <p className="text-tagline-2 text-white mt-5">
              Efforti became the execution engine we always needed. Predictive
              clarity changed everything.
            </p>
          </article>

          {/* <!-- Client Logos --> */}
          <div
            className="max-w-[1130px] mx-auto relative"
            data-ns-animate
            data-delay="0.6"
          >
            <div className="absolute left-0 top-5 h-full w-[7%] bg-gradient-to-r from-secondary to-transparent z-40"></div>
            <div className="absolute right-0 top-5 h-full w-[7%] bg-gradient-to-l from-(image:--color-gradient-5) to-transparent  z-40"></div>

            <div className="logos-marquee-container">
              <div
                className="flex items-center justify-center border-t border-accent/10 pt-10 gap-4 md:gap-8"
                role="group"
              >
                <figure className="min-w-[140px] md:min-w-[201px] ml-8">
                  <img
                    src="/images/icons/gray-client-logo-1.svg"
                    alt="Client company logo 1"
                    className="lg:w-auto"
                    width="120"
                    height="40"
                  />
                </figure>
                <figure className="min-w-[140px] md:min-w-[201px]">
                  <img
                    src="/images/icons/gray-client-logo-2.svg"
                    alt="Client company logo 2"
                    className="lg:w-auto"
                    width="120"
                    height="40"
                  />
                </figure>
                <figure className="min-w-[140px] md:min-w-[201px]">
                  <img
                    src="/images/icons/gray-client-logo-3.svg"
                    alt="Client company logo 3"
                    className="lg:w-auto"
                    width="120"
                    height="40"
                  />
                </figure>
                <figure className="min-w-[140px] md:min-w-[201px]">
                  <img
                    src="/images/icons/gray-client-logo-4.svg"
                    alt="Client company logo 4"
                    className="lg:w-auto"
                    width="120"
                    height="40"
                  />
                </figure>
                <figure className="min-w-[140px] md:min-w-[201px]">
                  <img
                    src="/images/icons/gray-client-logo-5.svg"
                    alt="Client company logo 5"
                    className="lg:w-auto"
                    width="120"
                    height="40"
                  />
                </figure>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

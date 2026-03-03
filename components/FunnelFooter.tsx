import Image from "next/image";
import Link from "next/link";
import { ScrollLink } from "./ScrollLink";

export default function FunnelFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer footer-two relative overflow-hidden bg-secondary ">
      <figure
        data-ns-animate
        data-delay="0.4"
        data-duration="0.8"
        data-direction="right"
        data-offset="400"
        className="pointer-events-none select-none absolute h-[618px] w-[617px] top-[-15%] md:top-[-21%] xl:top-[-24%] max-[376px]:right-[-78%] right-[-78%] md:right-[-43%] lg:right-[-29%] xl:right-[-19%] bg-no-repeat bg-top-right z-0 rotate-[-30deg]"
      >
        <Image
          className="size-full object-cover object-top"
          src="/images/ns-img-493.png"
          alt="Decorative gradient background"
          width={617}
          height={618}
        />
      </figure>

      <div className="main-container relative z-10 px-5 border-t border-t-stroke-6 ">
        <div className="grid grid-cols-12 gap-x-0 md:gap-y-16 pt-16 pb-6 justify-between">
          <div className="col-span-12 xl:col-span-4">
            <div data-ns-animate data-delay="0.3" className="xl:max-w-[306px]">
              <figure>
                <img
                  src="/logo/effort-white-smol.svg"
                  style={{ width: "45%" }}
                  alt="Efforti Logo"
                />
              </figure>
              <p className="text-accent/60 font-normal text-tagline-1 mt-4 mb-7">
                Efforti brings predictive insights, prescriptive
                recommendations, and automated communication into one
                intelligent leadership layer.
              </p>
            </div>
          </div>
          <div className="col-span-12 xl:col-span-8 grid grid-cols-1 md:grid-cols-12">
            <div className="hidden md:block md:col-span-4"></div>
            <div className="hidden md:block md:col-span-4"></div>
            <div className="col-span-1 md:col-span-4">
              <div data-ns-animate data-delay="0.6" className="space-y-8">
                <div className="gap-x-1 flex mt-4 justify-center sm:justify-start">
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/aicpa.avif"
                      alt="Efforti leadership layer preview"
                      className="w-[80px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/gdpr.webp"
                      alt="Efforti leadership layer preview"
                      className="w-[80px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/iso.webp"
                      alt="Efforti leadership layer preview"
                      className="w-[80px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/iso2.jpg"
                      alt="Efforti leadership layer preview"
                      className="w-[80px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 pb-10 text-center relative">
          <div className="flex flex-col items-center gap-4 md:flex-row md:justify-between md:gap-0">
            <p
              data-ns-animate
              data-delay="0.7"
              data-offset="10"
              data-start="top 105%"
              className="order-3 md:order-none text-tagline-1 max-sm:text-tagline-2 font-normal text-primary-50"
            >
              &copy;2026 RemoteDesk Private Limited. All Rights Reserved.
              {/* Copyright &copy;Efforti – smart application for modern business */}
            </p>
            <div className="footer-divider order-2 h-px w-full bg-stroke-6 md:absolute md:top-0 md:left-0 md:right-0 md:w-0 md:origin-center md:mx-auto md:order-none"></div>
            <div className="order-1 md:order-none flex items-center gap-3">
              <ul className="space-y-2 md:space-y-5 flex gap-x-5">
                <li className="mb-0">
                  <ScrollLink href="/terms-of-service" className="footer-link">
                    Terms of Service
                  </ScrollLink>
                </li>
                <li className="mb-0">
                  <ScrollLink href="/privacy-policy" className="footer-link">
                    {" "}
                    Privacy Policy{" "}
                  </ScrollLink>
                </li>
                <li className="mb-0">
                  <ScrollLink href="/gdpr-compliance" className="footer-link">
                    {" "}
                    GDPR Compliance{" "}
                  </ScrollLink>
                </li>
                <li className="mb-0">
                  <ScrollLink href="/cookie-policy" className="footer-link">
                    {" "}
                    Cookie Policy{" "}
                  </ScrollLink>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

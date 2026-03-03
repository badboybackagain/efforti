"use client";

import Link from "next/link";
import { ScrollLink } from "@/components/ScrollLink";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import { useState } from "react";
import Image from "next/image";
import { getEmailError } from "@/lib/emailValidation";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState("");
  const { execute, isReady } = useRecaptcha();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === "submitting" || status === "success") return;

    const emailError = getEmailError(email, "Please enter your email.");
    if (emailError) {
      setMessage(emailError);
      setStatus("error");
      return;
    }

    if (!isReady) {
      setMessage("ReCaptcha is not ready yet. Please wait a moment.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const token = await execute("newsletter_signup");
      if (!token) {
        setMessage("Captcha verification failed. Please try again.");
        setStatus("error");
        return;
      }

      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, token }),
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.error || "Failed to subscribe.");
      }

      setStatus("success");
      setMessage("Thanks for subscribing!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage(
        error instanceof Error ? error.message : "Something went wrong.",
      );
    }
  };

  return (
    <>
      {/* <!-- =========================
      Footer
      ===========================--> */}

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

        <div className="main-container px-5 py-14 relative z-10 max-[400px]:py-14">
          <div className="flex items-center flex-col lg:flex-row justify-between">
            <div className="xl:max-w-[650px] lg:max-w-[476px] w-full space-y-5 text-center lg:text-left max-[400px]:max-w-[270px]">
              <div className="space-y-3">
                <h2
                  data-ns-animate
                  data-delay="0.1"
                  className="text-accent text-heading-4 lg:text-heading-2 max-[400px]:text-heading-6"
                >
                  Productivity insights,
                  <br /> once a month.
                </h2>
                <p
                  data-ns-animate
                  data-delay="0.2"
                  className="text-accent/60 max-[400px]:text-tagline-2"
                >
                  We respect your inbox. Unsubscribe anytime.
                </p>
              </div>
            </div>

            <div className="lg:basis-[466px] space-y-6 md:ml-0 xl:ml-[100px] pt-[40px] lg:pt-[67px] w-full">
              <form
                data-ns-animate
                data-delay="0.3"
                onSubmit={handleSubmit}
                className="flex items-center flex-col gap-5 md:flex-row justify-start lg:gap-3 lg:max-w-full max-w-[505px] mx-auto lg:mx-0"
              >
                <input
                  type="email"
                  name="email"
                  id="userEmail-footer"
                  placeholder="Enter your email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (message) setMessage("");
                    if (status === "error") setStatus("idle");
                  }}
                  onBlur={(event) => {
                    const emailError = getEmailError(
                      event.target.value,
                      "Please enter your email.",
                    );
                    if (emailError) {
                      setMessage(emailError);
                      setStatus("error");
                    }
                  }}
                  className="px-[18px] shadow-1 h-12 py-3 placeholder:text-accent/60 font-normal rounded-full border border-stroke-7 lg:max-w-[340px] md:w-[71%] w-[85%]   focus:outline-none focus:border-accent/60 bg-accent/10 text-accent  placeholder:font-normal"
                />

                <button
                  type="submit"
                  disabled={status === "submitting" || status === "success"}
                  className="btn btn-md btn-white h-12 w-[85%] md:w-auto disabled:opacity-70 disabled:cursor-not-allowed"
                >
                  <span>
                    {status === "submitting" ? "Sending..." : "Get started"}
                  </span>
                </button>
              </form>
              {message && (
                <p
                  className={`text-sm text-center lg:text-left ${
                    status === "success" ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {message}
                </p>
              )}
              {/* <p className="mt-2 text-xs text-secondary/50 text-center lg:text-left">
                This site is protected by reCAPTCHA and the Google{" "}
                <Link
                  href="https://policies.google.com/privacy"
                  target="_blank"
                  className="text-secondary/70 hover:underline"
                >
                  Privacy Policy
                </Link>{" "}
                and{" "}
                <Link
                  href="https://policies.google.com/terms"
                  target="_blank"
                  className="text-secondary/70 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                apply.
              </p> */}

              <ul className="flex items-center justify-center lg:justify-start gap-[42px] max-[400px]:flex-col flex-row max-[400px]:gap-5">
                <li
                  data-ns-animate
                  data-delay="0.4"
                  className="flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="7"
                    viewBox="0 0 10 7"
                    fill="none"
                  >
                    <path
                      d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                      fill="white"
                    />
                  </svg>
                  <span className="text-accent/60 font-normal text-tagline-2">
                    Productivity insights.
                  </span>
                </li>
                <li
                  data-ns-animate
                  data-delay="0.5"
                  className="flex items-center gap-2"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="10"
                    height="7"
                    viewBox="0 0 10 7"
                    fill="none"
                  >
                    <path
                      d="M4.31661 6.75605L9.74905 1.42144C10.0836 1.0959 10.0836 0.569702 9.74905 0.244158C9.41446 -0.081386 8.87363 -0.081386 8.53904 0.244158L3.7116 4.99012L1.46096 2.78807C1.12636 2.46253 0.585538 2.46253 0.250945 2.78807C-0.0836483 3.11362 -0.0836483 3.63982 0.250945 3.96536L3.1066 6.75605C3.27347 6.91841 3.49253 7 3.7116 7C3.93067 7 4.14974 6.91841 4.31661 6.75605Z"
                      fill="white"
                    />
                  </svg>
                  <span className="text-accent/60 font-normal text-tagline-2">
                    No spam.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="main-container relative z-10 px-5 border-t border-t-stroke-6 ">
          <div className="grid grid-cols-12 gap-x-0 gap-y-16 pt-16 pb-12 justify-between">
            <div className="col-span-12 xl:col-span-4">
              <div
                data-ns-animate
                data-delay="0.3"
                className="xl:max-w-[306px]"
              >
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
                <div className="gap-x-1 flex mt-4 justify-center sm:justify-start">
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/aicpa.avif"
                      alt="Efforti leadership layer preview"
                      className="w-[60px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/gdpr.webp"
                      alt="Efforti leadership layer preview"
                      className="w-[60px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/iso.webp"
                      alt="Efforti leadership layer preview"
                      className="w-[60px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                  <figure className="h-full">
                    <Image
                      src="/images/rewards/iso2.jpg"
                      alt="Efforti leadership layer preview"
                      className="w-[60px] object-cover"
                      width={100}
                      height={60}
                    />
                  </figure>
                </div>
              </div>
            </div>
            <div className="col-span-12 xl:col-span-8 grid grid-cols-3 md:grid-cols-12">
              <div className="col-span-1 md:col-span-4">
                <div data-ns-animate data-delay="0.4" className="space-y-8">
                  <p className="sm:text-heading-6 text-tagline-1 font-medium text-primary-50 mb-4 sm:mb-8">
                    Company
                  </p>
                  <ul className="space-y-2 md:space-y-5">
                    <li>
                      <ScrollLink href="/features" className="footer-link">
                        {" "}
                        Product{" "}
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink href="/pricing" className="footer-link">
                        {" "}
                        Pricing
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink href="/contact" className="footer-link">
                        {" "}
                        Contact us{" "}
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        href="/contact/book-demo"
                        className="footer-link"
                      >
                        {" "}
                        Book a Free Demo
                      </ScrollLink>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-span-1 md:col-span-4">
                <div data-ns-animate data-delay="0.5" className="space-y-8">
                  <p className="sm:text-heading-6 text-tagline-1 font-medium text-primary-50 mb-4 sm:mb-8">
                    Resources
                  </p>
                  <ul className="space-y-2 md:space-y-5">
                    <li>
                      <ScrollLink
                        href="/resources?id=blogs"
                        className="footer-link"
                      >
                        {" "}
                        Blogs{" "}
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        href="/resources?id=whitepapers"
                        className="footer-link"
                      >
                        {" "}
                        Whitepapers
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        href="/resources?id=news-%26-events"
                        className="footer-link"
                      >
                        {" "}
                        News & Events
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        href="/resources?id=all"
                        className="footer-link"
                      >
                        {" "}
                        Brochures
                      </ScrollLink>
                    </li>
                  </ul>
                </div>
              </div>
              <div className="col-span-1 md:col-span-4">
                <div data-ns-animate data-delay="0.6" className="space-y-8">
                  <p className="sm:text-heading-6 text-tagline-1 font-medium text-primary-50 mb-4 sm:mb-8">
                    Legal Policies
                  </p>
                  <ul className="space-y-2 md:space-y-5">
                    <li>
                      <ScrollLink
                        href="/terms-of-service"
                        className="footer-link"
                      >
                        Terms of Service
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        href="/privacy-policy"
                        className="footer-link"
                      >
                        {" "}
                        Privacy Policy{" "}
                      </ScrollLink>
                    </li>
                    <li>
                      <ScrollLink
                        href="/gdpr-compliance"
                        className="footer-link"
                      >
                        {" "}
                        GDPR Compliance{" "}
                      </ScrollLink>
                    </li>
                    <li>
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
                <Link
                  href=" https://www.linkedin.com/company/efforti/"
                  className="footer-social-link"
                >
                  <span className="sr-only">LinkedIn</span>
                  <img
                    className="size-6"
                    src="/images/icons/linkedin.svg"
                    alt="LinkedIn"
                  />
                </Link>

                <div className="h-6 w-px bg-stroke-1/20"></div>
                <Link
                  href="https://www.instagram.com/efforti.ai/"
                  className="footer-social-link"
                >
                  <span className="sr-only">Instagram</span>
                  <img
                    className="size-6"
                    src="/images/icons/instagram.svg"
                    alt="Instagram"
                  />
                </Link>
                <div className="h-6 w-px bg-stroke-1/20"></div>
                <Link
                  href="https://x.com/EffortiAi"
                  className="footer-social-link"
                >
                  <span className="sr-only">Twitter</span>
                  <img
                    className="size-4"
                    src="/images/icons/twitter.svg"
                    alt="Twitter"
                  />
                </Link>

                <div className="h-6 w-px bg-stroke-1/20"></div>
                <Link
                  href="https://www.youtube.com/@Efforti_ai"
                  className="footer-social-link"
                >
                  <span className="sr-only">Youtube</span>
                  <img
                    className="size-6"
                    src="/images/icons/youtube.svg"
                    alt="Youtube"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;

"use client";

import React, { useMemo, useState } from "react";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import Link from "next/link";
import { getEmailError } from "@/lib/emailValidation";
import Image from "next/image";

type BookDemoContent = {
  heading: string;
  headingEmphasis: string;
  subheading: string;
  leftTitle: string;
  leftDescription: string;
  leftImage: string;
  formTitle: string;
  formSubtitle: string;
  submitLabel: string;
  successMessage: string;
  replyNote: string;
  roleOptions: string[];
  companySizeOptions: string[];
  goalLabel: string;
};

const defaultContent: BookDemoContent = {
  heading: "Schedule Your",
  headingEmphasis: "Demo",
  subheading: "Reach out and we'll get in touch within 24 hours.",
  leftTitle:
    "See how Efforti brings clarity, alignment, and execution intelligence to your organization.",
  leftDescription:
    "A live, guided walkthrough designed for leaders who want to eliminate operational chaos, detect blockers early, and run high-velocity teams—without micromanagement.",
  leftImage: "/images/contact/5.jpg",
  formTitle: "Contact us",
  formSubtitle: "Our team typically replies within one business day.",
  submitLabel: "Send Message",
  successMessage:
    "Thanks! We have received your request and will schedule your demo within 24 hours.",
  replyNote: "Our team typically replies within one business day.",
  roleOptions: [
    "Product",
    "Engineering",
    "Marketing",
    "Sales",
    "Operations",
    "Other",
  ],
  companySizeOptions: ["1-10", "11-50", "51-200", "201-500", "501-1000", "1000+"],
  goalLabel: "What would you like to achieve with Efforti?",
};

export default function BookDemo({
  content = defaultContent,
}: {
  content?: BookDemoContent;
}) {
  const initialForm = useMemo(
    () => ({
      fullName: "",
      email: "",
      company: "",
      role: "",
      companySize: "",
      goal: "",
    }),
    []
  );

  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const { execute, isReady } = useRecaptcha();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (submitError) setSubmitError("");
    if (status === "success") setStatus("idle");
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.fullName.trim())
      nextErrors.fullName = "Full name is required.";
    const emailError = getEmailError(formData.email, "Work email is required.");
    if (emailError) nextErrors.email = emailError;
    if (!formData.company.trim())
      nextErrors.company = "Company name is required.";
    if (!formData.companySize.trim())
      nextErrors.companySize = "Select a company size.";
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }
    setSubmitError("");
    if (!isReady) {
      setSubmitError("ReCaptcha is not ready yet. Please wait a moment.");
      return;
    }
    const token = await execute("book_demo");
    if (!token) {
      setSubmitError("ReCaptcha verification failed. Please try again.");
      setStatus("idle");
      return;
    }
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/book-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, token }),
      });
      const result = (await response.json()) as {
        success: boolean;
        error?: string;
      };
      if (!response.ok || !result.success) {
        setSubmitError(
          result.error ?? "Something went wrong. Please try again."
        );
        setStatus("idle");
        return;
      }
      setStatus("success");
      setFormData(initialForm);
    } catch {
      setSubmitError("Something went wrong. Please try again.");
      setStatus("idle");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {" "}
      <section className="pt-28 md:pt-40 pb-16 bg-background-13">
        <div className="main-container px-5">
          <div className="mx-auto max-w-[1200px]">
            <div className="mb-0 md:mb-11 text-center lg:max-w-[730px] lg:mx-auto">
              <h2 data-ns-animate data-delay="0.2" className="mb-3">
                {content.heading}
                <span className="text-gradient-strong">
                  {" "}
                  {content.headingEmphasis}
                </span>
              </h2>
              <p
                data-ns-animate
                data-delay="0.3"
                className="mt-2 text-tagline-1 text-secondary/70"
              >
                {content.subheading}
              </p>
            </div>
            <div className="md:grid grid-cols-12 overflow-hidden rounded-[28px] gap-x-10">
              <div className="col-span-12 lg:col-span-6 mb-13">
                <h5
                  data-ns-animate
                  data-delay="0.3"
                  className="mt-10 mb-3 hidden md:block"
                >
                  {content.leftTitle}
                </h5>
                <p
                  data-ns-animate
                  data-delay="0.4"
                  className="lg:max-w-[596px] hidden md:block"
                >
                  {content.leftDescription}
                </p>{" "}
                <figure
                  data-ns-animate
                  data-delay="0.3"
                  className="lg:max-w-[580px] lg:max-h-[370px] mt-10 hidden md:block"
                >
                  <Image
                    src={content.leftImage}
                    alt="Book a demo illustration"
                    className="w-full object-cover rounded-[20px]"
                    width={990}
                    height={700}
                    sizes="(max-width: 1024px) 90vw, 580px"
                  />
                </figure>
              </div>

              <div
                className="col-span-12 lg:col-span-6 bg-[#ffffff] p-6 sm:p-10 rounded-[28px]"
                data-ns-animate
                data-delay="0.3"
              >
                <div className="mx-auto max-w-[560px]">
                  <h1 className="text-heading-2 text-secondary">
                    {content.formTitle}
                  </h1>
                  <p className="mt-2 text-tagline-1 text-secondary/70">
                    <p>{content.formSubtitle}</p>
                  </p>

                  <form
                    id="bookdemo"
                    className="mt-8 space-y-5"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div>
                      <label className="block text-tagline-2 font-medium text-secondary mb-2">
                        Full name
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={handleChange}
                        className={`w-full rounded-xl bg-white px-4 py-3 text-secondary placeholder:text-secondary/50 ring-1 ring-black/10  focus:ring-2 focus:ring-secondary/30 ${
                          errors.fullName
                            ? "ring-red-300 focus:ring-red-300"
                            : ""
                        }`}
                      />
                      {errors.fullName && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-tagline-2 font-medium text-secondary mb-2">
                        Work email address
                      </label>
                      <input
                        type="email"
                        name="email"
                        placeholder="name@company.com"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={(event) => {
                          const emailError = getEmailError(
                            event.target.value,
                            "Work email is required."
                          );
                          setErrors((prev) => {
                            const next = { ...prev };
                            if (emailError) {
                              next.email = emailError;
                            } else {
                              delete next.email;
                            }
                            return next;
                          });
                        }}
                        className={`w-full rounded-xl bg-white px-4 py-3 text-secondary placeholder:text-secondary/50 ring-1 ring-black/10  focus:ring-2 focus:ring-secondary/30 ${
                          errors.email ? "ring-red-300 focus:ring-red-300" : ""
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-tagline-2 font-medium text-secondary mb-2">
                        Company name
                      </label>
                      <input
                        type="text"
                        name="company"
                        placeholder="Your company"
                        value={formData.company}
                        onChange={handleChange}
                        className={`w-full rounded-xl bg-white px-4 py-3 text-secondary placeholder:text-secondary/50 ring-1 ring-black/10  focus:ring-2 focus:ring-secondary/30 ${
                          errors.company
                            ? "ring-red-300 focus:ring-red-300"
                            : ""
                        }`}
                      />
                      {errors.company && (
                        <p className="mt-2 text-xs text-red-600">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div className="grid grid-cols-12 gap-4">
                      <div className="col-span-12 sm:col-span-6">
                        <label className="block text-tagline-2 font-medium text-secondary mb-2">
                          Role / team{" "}
                          <span className="text-secondary/50">(optional)</span>
                        </label>
                        <select
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          className="w-full rounded-xl bg-white px-4 py-3 text-secondary ring-1 ring-black/10  focus:ring-2 focus:ring-secondary/30"
                        >
                          <option value="">Select role / team</option>
                          {content.roleOptions.map((role) => (
                            <option key={role}>{role}</option>
                          ))}
                        </select>
                      </div>
                      <div className="col-span-12 sm:col-span-6">
                        <label className="block text-tagline-2 font-medium text-secondary mb-2">
                          Company size
                        </label>
                        <select
                          name="companySize"
                          value={formData.companySize}
                          onChange={handleChange}
                          className={`w-full rounded-xl bg-white px-4 py-3 text-secondary ring-1 ring-black/10  focus:ring-2 focus:ring-secondary/30 ${
                            errors.companySize
                              ? "ring-red-300 focus:ring-red-300"
                              : ""
                          }`}
                        >
                          <option value="">Select company size</option>
                          {content.companySizeOptions.map((size) => (
                            <option key={size}>{size}</option>
                          ))}
                        </select>
                        {errors.companySize && (
                          <p className="mt-2 text-xs text-red-600">
                            {errors.companySize}
                          </p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-tagline-2 font-medium text-secondary mb-2">
                        {content.goalLabel}{" "}
                        <span className="text-secondary/50">(optional)</span>
                      </label>

                      <textarea
                        rows={5}
                        name="goal"
                        placeholder="Tell us your goal or priority"
                        value={formData.goal}
                        onChange={handleChange}
                        className="w-full resize-none rounded-xl bg-white px-4 py-3 text-secondary placeholder:text-secondary/50 ring-1 ring-black/10  focus:ring-2 focus:ring-secondary/30"
                      />
                    </div>

                    {status === "success" && (
                      <div className="rounded-xl bg-green-50 border border-green-200 text-green-800 px-4 py-3 text-sm">
                        {content.successMessage}
                      </div>
                    )}
                    {submitError && (
                      <div className="rounded-xl bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">
                        {submitError}
                      </div>
                    )}
                    <div className="text-center">
                      <div
                        data-ns-animate
                        data-delay="0.4"
                        hdata-direction="left"
                        data-offset="50"
                        data-instant
                        className="w-[90%] md:w-auto"
                      >
                        <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
                          <button
                            type="submit"
                            disabled={isSubmitting}
                            className="inline-flex items-center bg-black text-white justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto disabled:cursor-not-allowed disabled:opacity-70"
                          >
                            <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                              {isSubmitting
                                ? "Sending..."
                                : content.submitLabel}
                            </span>

                            <div className="relative overflow-hidden size-6">
                              <span className="group-hover/btn-v2:translate-x-1 -translate-x-6 absolute inset-0 transition-all duration-300 ease-in-out size-6 btn-v2-icon">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  viewBox="0 0 24 24"
                                  fill="currentColor"
                                  className="text-white"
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
                                  fill="currentColor"
                                  className="text-white"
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
                          </button>
                        </div>
                      </div>
                    </div>
                  </form>

                  <div className="mt-4 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 opacity-90">
                    <p>{content.replyNote}</p>
                  </div>
                  {/* <p className="mt-4 text-xs text-secondary/50 text-center">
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
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

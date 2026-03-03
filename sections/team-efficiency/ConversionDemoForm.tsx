"use client";

import React, { useMemo, useState } from "react";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import { getEmailError } from "@/lib/emailValidation";

type ConversionDemoFormContent = {
  heading: string;
  headingEmphasis?: string;
  subheading: string;
  leftTitle?: string;
  leftTitleEmphasis?: string;
  leftDescription?: string;
  leftIntro?: string;
  leftPointers?: Array<{ text: string; delay?: string | number }>;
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

const defaultContent: ConversionDemoFormContent = {
  heading: "Get Your Team’s Effort Report",
  headingEmphasis: "Free Demo",
  subheading:
    "See how Efforti uncovers hidden productivity gaps in your workflow.",

  leftTitle: "Stop Guessing.\nStart Managing",
  leftTitleEmphasis: "Effort With Data.",
  leftDescription:
    "Efforti gives SME leaders real-time visibility into how work hours are spent — so you can fix inefficiencies and reallocate effort where it matters most.",
  leftIntro: "With Efforti, you can:",
  leftPointers: [
    { text: "Identify hidden productivity leaks" },
    { text: "Understand real effort distribution across teams" },
    { text: "Spot overload and underutilization early" },
    { text: "Make smarter resourcing decisions" },
    { text: "Improve delivery timelines without micromanagement" },
  ],
  leftImage: "/images/contact/4.png",
  formTitle: "Team Efficiency Form",
  formSubtitle: "Our team typically replies within one business day.",
  submitLabel: "Book Free Demo",
  successMessage:
    "Thanks! We have received your request and will schedule your demo within 24 hours.",
  replyNote: "We respect your privacy. No spam. Only product communication.",
  roleOptions: [
    "Product",
    "Engineering",
    "Marketing",
    "Sales",
    "Operations",
    "Other",
  ],
  companySizeOptions: [
    "1-10",
    "11-50",
    "51-200",
    "201-500",
    "501-1000",
    "1000+",
  ],
  goalLabel: "What would you like to achieve with Efforti?",
};

export default function ConversionDemoForm({
  content = defaultContent,
}: {
  content?: Partial<ConversionDemoFormContent>;
}) {
  const mergedContent: ConversionDemoFormContent = {
    ...defaultContent,
    ...content,
    roleOptions: content?.roleOptions ?? defaultContent.roleOptions,
    companySizeOptions:
      content?.companySizeOptions ?? defaultContent.companySizeOptions,
    leftPointers: content?.leftPointers ?? defaultContent.leftPointers,
  };
  const formHeading = mergedContent.headingEmphasis
    ? `${mergedContent.heading} - ${mergedContent.headingEmphasis}`
    : mergedContent.heading;
  const leftTitleLines = mergedContent.leftTitle?.split("\n") ?? [];
  const initialForm = useMemo(
    () => ({
      fullName: "",
      email: "",
      company: "",
      role: "",
      companySize: "",
      goal: "",
    }),
    [],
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
    >,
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
    const token = await execute("team_efficiency_form");
    if (!token) {
      setSubmitError("ReCaptcha verification failed. Please try again.");
      setStatus("idle");
      return;
    }
    try {
      setIsSubmitting(true);
      const response = await fetch("/api/team-efficiency", {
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
          result.error ?? "Something went wrong. Please try again.",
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
      <section
        className="pt-32 md:pt-32 pb-20 bg-white bg-[url('/images/ns-img-261.svg')] bg-no-repeat bg-bottom-right"
        id="ctaform"
      >
        <div className="main-container px-5">
          <div className="mx-auto max-w-[1200px]">
            <div className="md:grid grid-cols-12 overflow-hidden rounded-[28px] gap-x-10">
              <div className="col-span-12 lg:col-span-6 mb-13 flex ">
                {/*  */}
                <div className="space-y-6 mt-16">
                  <h2
                    data-ns-animate
                    data-delay="0.3"
                    className="lg:max-w-[645px] md:max-w-[500px] max-sm:mx-5 md:mx-0 mx-auto"
                  >
                    {leftTitleLines.map((line, index) => (
                      <React.Fragment key={`${line}-${index}`}>
                        {line}
                        {index < leftTitleLines.length - 1 ? <br /> : null}
                      </React.Fragment>
                    ))}
                    {mergedContent.leftTitleEmphasis &&
                    leftTitleLines.length > 0 ? (
                      <br />
                    ) : null}
                    {mergedContent.leftTitleEmphasis ? (
                      <span className="text-gradient-strong">
                        {mergedContent.leftTitleEmphasis}
                      </span>
                    ) : null}
                  </h2>
                  <p
                    data-ns-animate
                    data-delay="0.4"
                    className="lg:max-w-[595px] sm:max-w-[400px] max-w-[350px] lg:mx-0 mx-auto"
                  >
                    {mergedContent.leftDescription}
                  </p>

                  <ul className="list-none space-y-4 mb-14 max-[426px]:mb-10 ">
                    {" "}
                    <p
                      data-ns-animate
                      data-delay="0.4"
                      className="lg:max-w-[595px] sm:max-w-[400px] max-w-[350px] lg:mx-0 mx-auto !text-gray-900 mt-6 font-medium"
                    >
                      {mergedContent.leftIntro}
                    </p>
                    {mergedContent.leftPointers?.map((data, index) => (
                      <li
                        key={index}
                        data-ns-animate
                        data-delay={data.delay}
                        className="flex items-center gap-2"
                      >
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 18 18"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <rect
                            width="18"
                            height="18"
                            rx="9"
                            fill=""
                            className="fill-secondary "
                          />
                          <path
                            d="M8.31661 12.7561L13.7491 7.42144C14.0836 7.0959 14.0836 6.5697 13.7491 6.24416C13.4145 5.91861 12.8736 5.91861 12.539 6.24416L7.7116 10.9901L5.46096 8.78807C5.12636 8.46253 4.58554 8.46253 4.25095 8.78807C3.91635 9.11362 3.91635 9.63982 4.25095 9.96536L7.1066 12.7561C7.27347 12.9184 7.49253 13 7.7116 13C7.93067 13 8.14974 12.9184 8.31661 12.7561Z"
                            fill=""
                            className="fill-white "
                          />
                        </svg>

                        <span className="text-secondary !text-gray-600">
                          {data.text}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div
                className="col-span-12 lg:col-span-6 bg-background-13 p-6 sm:p-10 rounded-[28px]"
                data-ns-animate
                data-delay="0.3"
              >
                <div className="mx-auto max-w-[560px]">
                  <h3 className="text-heading-4 text-secondary">
                    {formHeading}
                  </h3>
                  <p className="mt-2 text-tagline-1 text-secondary/70">
                    {mergedContent.subheading}
                  </p>

                  <form
                    id="teamEfficiencyForm"
                    className="mt-8 space-y-5"
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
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
                            "Work email is required.",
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
                          {mergedContent.roleOptions.map((role) => (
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
                          {mergedContent.companySizeOptions.map((size) => (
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
                        {mergedContent.goalLabel}{" "}
                        <span className="text-secondary/50">(optional)</span>
                      </label>
                      <textarea
                        rows={3}
                        name="goal"
                        placeholder="Tell us your goal or priority"
                        value={formData.goal}
                        onChange={handleChange}
                        className="w-full resize-none rounded-xl bg-white px-4 py-3 text-secondary placeholder:text-secondary/50 ring-1 ring-black/10  focus:ring-2 focus:ring-secondary/30"
                      />
                    </div>

                    {status === "success" && (
                      <div className="rounded-xl bg-green-50 border border-green-200 text-green-800 px-4 py-3 text-sm">
                        {mergedContent.successMessage}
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
                                : mergedContent.submitLabel}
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
                    <p className="text-sm">{mergedContent.replyNote}</p>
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

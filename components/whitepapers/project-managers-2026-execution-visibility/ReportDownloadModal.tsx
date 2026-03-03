"use client";

import {
  useMemo,
  useRef,
  useState,
  useEffect,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useRouter } from "next/navigation";
import { useRecaptcha } from "@/hooks/useRecaptcha";

type FormState = {
  firstName: string;
  email: string;
};

const OPEN_SELECTOR = "[data-report-download]";

export default function ReportDownloadModal() {
  const router = useRouter();
  const { execute, isReady } = useRecaptcha();
  const firstInputRef = useRef<HTMLInputElement | null>(null);
  const initialForm = useMemo<FormState>(
    () => ({
      firstName: "",
      email: "",
    }),
    [],
  );
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      const trigger = target.closest(OPEN_SELECTOR);
      if (!trigger) return;
      event.preventDefault();
      setIsModalOpen(true);
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, []);

  useEffect(() => {
    if (!isModalOpen) return;
    const timer = window.setTimeout(() => {
      firstInputRef.current?.focus();
    }, 0);
    return () => window.clearTimeout(timer);
  }, [isModalOpen]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsModalOpen(false);
        setErrors({});
        setSubmitError("");
      }
    };
    if (isModalOpen) {
      document.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isModalOpen]);

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setErrors({});
    setSubmitError("");
  };

  const handleChange = (
    event: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => {
      const next = { ...prev };
      delete next[name];
      return next;
    });
    if (submitError) setSubmitError("");
  };

  const getEmailError = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return "Work email is required.";
    if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(trimmed))
      return "Enter a valid email address.";
    if (trimmed.includes("..")) return "Enter a valid email address.";
    const domain = trimmed.split("@")[1] ?? "";
    if (
      domain.startsWith(".") ||
      domain.endsWith(".") ||
      domain.startsWith("-") ||
      domain.endsWith("-") ||
      domain.includes(".-") ||
      domain.includes("-.")
    )
      return "Enter a valid email address.";
    return "";
  };

  const validate = () => {
    const nextErrors: Record<string, string> = {};
    if (!formData.firstName.trim())
      nextErrors.firstName = "Full name is required.";
    const emailError = getEmailError(formData.email);
    if (emailError) nextErrors.email = emailError;
    return nextErrors;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      return;
    }
    setSubmitError("");
    if (!isReady) {
      setSubmitError("ReCaptcha is not ready yet. Please wait a moment.");
      return;
    }
    const token = await execute("report_download");
    if (!token) {
      setSubmitError("ReCaptcha verification failed. Please try again.");
      return;
    }
    try {
      setIsSubmitting(true);
      const response = await fetch(
        "/api/report-download-project-managers-2026",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            reportName: "Project Managers 2026 Whitepaper",
            token,
          }),
        },
      );
      const result = (await response.json()) as {
        success: boolean;
        error?: string;
      };
      if (!response.ok || !result.success) {
        setSubmitError(
          result.error ?? "Something went wrong. Please try again.",
        );
        return;
      }
      setFormData(initialForm);
      setIsModalOpen(false);
      router.push("/thankyou-project-managers-2026");
    } catch {
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isModalOpen) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4 py-6">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Close modal"
        onClick={handleCloseModal}
      />
      <div
        className="relative w-full max-w-[640px] rounded-[28px] bg-white p-6 sm:p-8 shadow-xl"
        role="dialog"
        aria-modal="true"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-heading-4 text-secondary">
              Get the whitepaper
            </h3>
            <p className="mt-1 text-tagline-1 text-secondary/70">
              Share a few details and we&apos;ll send the whitepaper.
            </p>
          </div>
          <button
            type="button"
            onClick={handleCloseModal}
            className="rounded-full border border-stroke-2 px-3 py-1.5 text-sm text-secondary/70 hover:text-secondary"
          >
            Close
          </button>
        </div>

        <form className="mt-6 space-y-5" onSubmit={handleSubmit} noValidate>
          <div>
            <label
              className="block text-tagline-2 font-medium text-secondary mb-2"
              htmlFor="report-first-name"
            >
              Full name
            </label>
            <input
              ref={firstInputRef}
              id="report-first-name"
              type="text"
              name="firstName"
              placeholder="Enter your Full name"
              value={formData.firstName}
              onChange={handleChange}
              autoComplete="given-name"
              aria-invalid={Boolean(errors.firstName)}
              aria-describedby={
                errors.firstName ? "report-first-name-error" : undefined
              }
              className={`w-full rounded-xl bg-white px-4 py-3 text-secondary placeholder:text-secondary/50 ring-1 ring-black/10 focus:ring-2 focus:ring-secondary/30 ${
                errors.firstName ? "ring-red-300 focus:ring-red-300" : ""
              }`}
            />
            {errors.firstName && (
              <p
                id="report-first-name-error"
                className="mt-2 text-xs text-red-600"
                role="alert"
              >
                {errors.firstName}
              </p>
            )}
          </div>

          <div>
            <label
              className="block text-tagline-2 font-medium text-secondary mb-2"
              htmlFor="report-email"
            >
              Work email address
            </label>
            <input
              id="report-email"
              type="email"
              name="email"
              placeholder="name@company.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={(event) => {
                const emailError = getEmailError(event.target.value);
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
              autoComplete="email"
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "report-email-error" : undefined}
              className={`w-full rounded-xl bg-white px-4 py-3 text-secondary placeholder:text-secondary/50 ring-1 ring-black/10 focus:ring-2 focus:ring-secondary/30 ${
                errors.email ? "ring-red-300 focus:ring-red-300" : ""
              }`}
            />
            {errors.email && (
              <p
                id="report-email-error"
                className="mt-2 text-xs text-red-600"
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>

          {submitError && (
            <div
              className="rounded-xl bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm"
              role="alert"
            >
              {submitError}
            </div>
          )}
          <div className="text-center">
            <div className="group/btn-v2 inline-block {=$class} w-[85%] rounded-full md:w-auto mx-auto md:mx-0 duration-500 transition-transform ease-in-out">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center bg-black text-white justify-center rounded-full cursor-pointer gap-1.5 btn-md-v2 text-center transition-all duration-500 ease-in-out font-medium text-nowrap lowercase w-full md:w-auto mx-auto md:mx-0 h-12 md:h-auto disabled:cursor-not-allowed disabled:opacity-70"
              >
                <span className="inline-block transition-transform duration-300 ease-in-out first-letter:uppercase">
                  {isSubmitting ? "Preparing..." : "Get whitepaper"}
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
        </form>
      </div>
    </div>
  );
}

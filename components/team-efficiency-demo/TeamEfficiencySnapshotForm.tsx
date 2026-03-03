"use client";

import React, { useMemo, useState } from "react";
import { useRecaptcha } from "@/hooks/useRecaptcha";
import { getEmailError } from "@/lib/emailValidation";

type SnapshotFormContent = {
  title: string;
  subtitle: string;
  submitLabel: string;
  successMessage: string;
  note: string;
};

const defaultContent: SnapshotFormContent = {
  title: "Get Your Free Team Efficiency Snapshot",
  subtitle:
    "Instant access to a leadership-ready view of capacity, risk, and focus.",
  submitLabel: "Get My Team Snapshot",
  successMessage:
    "Thanks! Your snapshot request is in. We'll send access shortly.",
  note: "No spam. No credit card. Instant access.",
};

type SnapshotFormProps = {
  id?: string;
  source?: string;
  className?: string;
  content?: Partial<SnapshotFormContent>;
};

export default function TeamEfficiencySnapshotForm({
  id,
  source,
  className,
  content,
}: SnapshotFormProps) {
  const mergedContent: SnapshotFormContent = {
    ...defaultContent,
    ...content,
  };

  const initialForm = useMemo(
    () => ({
      fullName: "",
      email: "",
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
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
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
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Full name is required.";
    }
    const emailError = getEmailError(formData.email, "Work email is required.");
    if (emailError) nextErrors.email = emailError;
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

    const token = await execute("team_efficiency_snapshot");
    if (!token) {
      setSubmitError("ReCaptcha verification failed. Please try again.");
      setStatus("idle");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/team-efficiency-snapshot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...formData, token, source }),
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
    <div
      id={id}
      className={`rounded-3xl bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.25)] sm:p-8 ${
        className ?? ""
      }`}
    >
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
          Team Efficiency Snapshot
        </p>
        <h3 className="text-2xl font-semibold text-slate-900">
          {mergedContent.title}
        </h3>
        <p className="text-sm text-slate-600">{mergedContent.subtitle}</p>
      </div>

      <form
        className="mt-6 space-y-4"
        onSubmit={handleSubmit}
        noValidate
      >
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Full Name
          </label>
          <input
            type="text"
            name="fullName"
            placeholder="Enter your full name"
            value={formData.fullName}
            onChange={handleChange}
            className={`w-full rounded-xl bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 ring-1 ring-slate-200 focus:ring-2 focus:ring-slate-900/30 ${
              errors.fullName ? "ring-red-300 focus:ring-red-300" : ""
            }`}
          />
          {errors.fullName && (
            <p className="mt-2 text-xs text-red-600">{errors.fullName}</p>
          )}
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Work Email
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
            className={`w-full rounded-xl bg-white px-4 py-3 text-slate-900 placeholder:text-slate-400 ring-1 ring-slate-200 focus:ring-2 focus:ring-slate-900/30 ${
              errors.email ? "ring-red-300 focus:ring-red-300" : ""
            }`}
          />
          {errors.email && (
            <p className="mt-2 text-xs text-red-600">{errors.email}</p>
          )}
        </div>

        {status === "success" && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 text-sm">
            {mergedContent.successMessage}
          </div>
        )}
        {submitError && (
          <div className="rounded-xl bg-red-50 border border-red-200 text-red-800 px-4 py-3 text-sm">
            {submitError}
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex w-full items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-[0_20px_40px_rgba(15,23,42,0.35)] transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Sending..." : mergedContent.submitLabel}
        </button>

        <p className="text-xs text-slate-500 text-center">
          {mergedContent.note}
        </p>
      </form>
    </div>
  );
}

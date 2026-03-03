import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import {
  buildEmailTemplate,
  buildProjectManagers2026UserEmail,
} from "../_lib/emailTemplate";
import { isEmailValid } from "@/lib/emailValidation";

type RecaptchaVerifyResponse = {
  success: boolean;
  score?: number;
  "error-codes"?: string[];
};

type ReportDownloadPayload = {
  firstName: string;
  email: string;
  reportName?: string;
  token: string;
};

function getRequiredEnv(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing ${name}.`);
  return value;
}

async function verifyRecaptcha(token: string) {
  const secret = getRequiredEnv("RECAPTCHA_SECRET_KEY");
  const formData = new URLSearchParams();
  formData.append("secret", secret);
  formData.append("response", token);

  const response = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    },
  );

  const result = (await response.json()) as RecaptchaVerifyResponse;
  if (!result.success) return false;
  if (result.score !== undefined && result.score < 0.5) return false;
  return true;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ReportDownloadPayload>;
    const payload: ReportDownloadPayload = {
      firstName: body.firstName?.trim() ?? "",
      email: body.email?.trim() ?? "",
      reportName: body.reportName?.trim() ?? "Project Managers 2026 Whitepaper",
      token: body.token ?? "",
    };

    if (!payload.firstName || !payload.email || !payload.token) {
      return NextResponse.json(
        { success: false, error: "Missing required fields." },
        { status: 400 },
      );
    }

    if (!isEmailValid(payload.email)) {
      return NextResponse.json(
        { success: false, error: "Please enter Work email address" },
        { status: 400 },
      );
    }

    const captchaOk = await verifyRecaptcha(payload.token);
    if (!captchaOk) {
      return NextResponse.json(
        { success: false, error: "Captcha verification failed." },
        { status: 400 },
      );
    }

    const host = getRequiredEnv("SMTP_HOST");
    const port = Number(process.env.SMTP_PORT ?? "465");
    const secure = (process.env.SMTP_SECURE ?? "true") === "true";
    const user = getRequiredEnv("SMTP_USER");
    const pass = getRequiredEnv("SMTP_PASS");
    const from = process.env.SMTP_FROM ?? user;
    const to = (process.env.SMTP_TO ?? user)
      .split(/[,;]/)
      .map((address) => address.trim())
      .filter(Boolean);

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure,
      auth: { user, pass },
    });

    const { html, text } = buildEmailTemplate({
      title: "New Report Download Request",
      intro: "A report download was requested.",
      details: [
        { label: "Report", value: payload.reportName || "N/A" },
        { label: "Full Name", value: payload.firstName },
        { label: "Email", value: payload.email },
      ],
      footer: "Send the report link and related resources.",
    });

    await transporter.sendMail({
      from,
      to,
      subject: `Report Request: ${payload.reportName} ${payload.firstName}`,
      text,
      html,
    });

    const userEmail = payload.email;
    const downloadUrl = "https://www.efforti.ai/pdf/project-managers-2026.pdf";
    const { html: userHtml, text: userText } =
      buildProjectManagers2026UserEmail({
        reportTitle: payload.reportName || "Project Managers 2026 Whitepaper",
        firstName: payload.firstName,
        downloadUrl,
      });

    await transporter.sendMail({
      from,
      to: userEmail,
      subject: "Your Project Managers 2026 whitepaper is ready",
      text: userText,
      html: userHtml,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unexpected server error.";
    return NextResponse.json(
      { success: false, error: message },
      { status: 500 },
    );
  }
}

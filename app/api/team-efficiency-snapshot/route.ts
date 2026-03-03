import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { buildEmailTemplate } from "../_lib/emailTemplate";
import { isEmailValid } from "@/lib/emailValidation";

type RecaptchaVerifyResponse = {
  success: boolean;
  score?: number;
  "error-codes"?: string[];
};

type TeamEfficiencySnapshotPayload = {
  fullName: string;
  email: string;
  source?: string;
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
    const body = (await request.json()) as Partial<TeamEfficiencySnapshotPayload>;
    const payload: TeamEfficiencySnapshotPayload = {
      fullName: body.fullName?.trim() ?? "",
      email: body.email?.trim() ?? "",
      source: body.source?.trim() ?? "",
      token: body.token ?? "",
    };

    if (!payload.fullName || !payload.email || !payload.token) {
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
      title: "Team Efficiency Snapshot",
      intro:
        "A new Team Efficiency Snapshot request has been received.",
      details: [
        { label: "Name", value: payload.fullName },
        { label: "Email", value: payload.email },
        { label: "Source", value: payload.source || "Team Efficiency Demo" },
      ],
      footer: "Send the snapshot within one business day for best conversion.",
    });

    await transporter.sendMail({
      from,
      to,
      subject: `Team Efficiency Snapshot: ${payload.fullName}`,
      text,
      html,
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

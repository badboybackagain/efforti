import { NextResponse } from "next/server";

type VerifyResponse = {
  success: boolean;
  "error-codes"?: string[];
};

export async function POST(request: Request) {
  const secret = process.env.RECAPTCHA_SECRET_KEY;
  if (!secret) {
    return NextResponse.json(
      { success: false, error: "Missing secret key." },
      { status: 500 }
    );
  }

  const body = await request.json().catch(() => null);
  const token = typeof body?.token === "string" ? body.token : "";
  if (!token) {
    return NextResponse.json(
      { success: false, error: "Missing token." },
      { status: 400 }
    );
  }

  const formData = new URLSearchParams();
  formData.append("secret", secret);
  formData.append("response", token);

  const response = await fetch(
    "https://www.google.com/recaptcha/api/siteverify",
    {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: formData.toString(),
    }
  );

  const result = (await response.json()) as VerifyResponse;

  return NextResponse.json({
    success: Boolean(result?.success),
    errorCodes: result?.["error-codes"] ?? [],
  });
}

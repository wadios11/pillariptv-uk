import { NextResponse } from "next/server";

interface ContactPayload {
  type?: "contact" | "trial" | "reseller" | "order";
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const firstName = (body.firstName || "").trim();
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();

    if (!firstName || !email || !message) {
      return NextResponse.json(
        { error: "Please complete all required fields (name, email and message)." },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const prefix =
      body.type === "trial"
        ? "UK-TRIAL"
        : body.type === "reseller"
          ? "UK-RES"
          : body.type === "order"
            ? "UK-ORD"
            : "UK-MSG";
    const randomPart = Math.random().toString(36).substring(2, 8).toUpperCase();
    const referenceId = `${prefix}-${randomPart}`;

    // Production hook: connect your transactional email provider (Resend, Postmark, SendGrid)
    // or UK CRM webhook here using environment variables.
    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt: new Date().toISOString(),
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload. Please try again." },
      { status: 400 }
    );
  }
}

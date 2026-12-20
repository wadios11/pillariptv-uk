import { NextResponse } from "next/server";
import { siteConfig } from "@/config/site";

interface ContactPayload {
  type?: "contact" | "trial" | "reseller" | "order";
  firstName?: string;
  lastName?: string;
  email?: string;
  subject?: string;
  message?: string;
}

interface CloudflareSendEmailBinding {
  send(message: {
    from: { email: string; name: string };
    to: string;
    replyTo?: { email: string; name: string };
    subject: string;
    text: string;
    html: string;
  }): Promise<{ messageId?: string }>;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;
    const firstName = (body.firstName || "").trim();
    const lastName = (body.lastName || "").trim();
    const fullName = [firstName, lastName].filter(Boolean).join(" ");
    const email = (body.email || "").trim();
    const rawSubject = (body.subject || "").trim();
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

    const typeLabel =
      body.type === "trial"
        ? "24-Hour UK Free Trial"
        : body.type === "reseller"
          ? "UK Reseller Enquiry"
          : body.type === "order"
            ? "UK Subscription Order"
            : "Contact Message";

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
    const receivedAt = new Date().toISOString();

    const emailSubject = `[${referenceId}] ${rawSubject || typeLabel} — ${fullName}`;
    const plainText = [
      `New ${typeLabel} from ${siteConfig.brandName}`,
      `Reference ID: ${referenceId}`,
      `Date (UTC): ${receivedAt}`,
      `Name: ${fullName}`,
      `Email: ${email}`,
      `Subject: ${rawSubject || typeLabel}`,
      "",
      "Details:",
      message,
    ].join("\n");

    const htmlBody = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0c0c0c; color: #e5e5e5; padding: 24px; border-radius: 12px; border: 1px solid #25c96f;">
        <h2 style="color: #25c96f; margin-top: 0;">New ${escapeHtml(typeLabel)}</h2>
        <p style="margin: 4px 0;"><strong>Reference:</strong> ${escapeHtml(referenceId)}</p>
        <p style="margin: 4px 0;"><strong>Name:</strong> ${escapeHtml(fullName)}</p>
        <p style="margin: 4px 0;"><strong>Customer Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #a4ffb1;">${escapeHtml(email)}</a></p>
        <p style="margin: 4px 0;"><strong>Subject:</strong> ${escapeHtml(rawSubject || typeLabel)}</p>
        <hr style="border: 0; border-top: 1px solid #2a2a2a; margin: 16px 0;" />
        <p style="white-space: pre-wrap; line-height: 1.6; color: #ffffff;">${escapeHtml(message)}</p>
        <hr style="border: 0; border-top: 1px solid #2a2a2a; margin: 16px 0;" />
        <p style="font-size: 12px; color: #8e95a0;">Sent from ${escapeHtml(siteConfig.siteUrl)} · Reply directly to this email to answer the customer.</p>
      </div>
    `.trim();

    let emailDispatched = false;
    let emailError: string | undefined;

    try {
      const cfWorkers = (await import("cloudflare:workers")) as {
        env?: { EMAIL?: CloudflareSendEmailBinding };
      };
      const emailBinding = cfWorkers.env?.EMAIL;
      if (emailBinding) {
        await emailBinding.send({
          from: { email: siteConfig.supportEmail, name: siteConfig.brandName },
          to: siteConfig.notificationEmail,
          replyTo: { email, name: fullName },
          subject: emailSubject,
          text: plainText,
          html: htmlBody,
        });
        emailDispatched = true;
      }
    } catch (err) {
      emailError = err instanceof Error ? err.message : String(err);
      console.error(
        JSON.stringify({
          event: "contact_email_send_failed",
          referenceId,
          type: body.type || "contact",
          error: emailError,
        })
      );
    }

    return NextResponse.json(
      {
        ok: true,
        referenceId,
        receivedAt,
        emailDispatched,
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

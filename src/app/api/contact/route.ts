import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const MAX_BODY_BYTES = 8 * 1024; // 8 KB
const MAX_NAME_LENGTH = 120;
const MIN_NAME_LENGTH = 2;
const MAX_EMAIL_LENGTH = 254;
const MIN_MESSAGE_LENGTH = 10;
const MAX_MESSAGE_LENGTH = 1000;

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  website?: unknown; // honeypot field
}

function validateEmail(email: string): boolean {
  return (
    email.length <= MAX_EMAIL_LENGTH &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
  );
}

function escapeHtml(input: string): string {
  return input
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

class PayloadTooLargeError extends Error {
  constructor() {
    super("Request body is too large.");
  }
}

async function readBoundedBody(
  req: NextRequest,
  maxBytes: number,
): Promise<string> {
  const contentLengthHeader = req.headers.get("content-length");
  if (contentLengthHeader !== null) {
    const declaredLength = Number(contentLengthHeader);
    if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
      throw new PayloadTooLargeError();
    }
  }

  if (!req.body || req.bodyUsed) {
    return "";
  }

  const reader = req.body.getReader();
  const chunks: Uint8Array[] = [];
  let totalBytes = 0;

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value || value.byteLength === 0) continue;

      totalBytes += value.byteLength;
      if (totalBytes > maxBytes) {
        await reader.cancel().catch(() => {});
        throw new PayloadTooLargeError();
      }
      chunks.push(value);
    }
  } finally {
    reader.releaseLock();
  }

  const combined = new Uint8Array(totalBytes);
  let offset = 0;
  for (const chunk of chunks) {
    combined.set(chunk, offset);
    offset += chunk.byteLength;
  }

  return new TextDecoder("utf-8").decode(combined);
}

export async function POST(req: NextRequest) {
  try {
    let rawBody: string;
    try {
      rawBody = await readBoundedBody(req, MAX_BODY_BYTES);
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return NextResponse.json(
          { error: "Request body is too large." },
          { status: 413 },
        );
      }
      return NextResponse.json(
        { error: "Unable to read request body." },
        { status: 400 },
      );
    }

    let parsed: unknown;
    try {
      parsed = JSON.parse(rawBody);
    } catch {
      return NextResponse.json(
        { error: "Invalid JSON payload." },
        { status: 400 },
      );
    }

    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 },
      );
    }

    const body = parsed as ContactPayload;

    // Honeypot check: reject automated bot submissions without calling Resend
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { error: "Invalid submission." },
        { status: 400 },
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const email = typeof body.email === "string" ? body.email.trim() : "";
    const message = typeof body.message === "string" ? body.message.trim() : "";

    if (name.length < MIN_NAME_LENGTH) {
      return NextResponse.json(
        { error: `Name must be at least ${MIN_NAME_LENGTH} characters.` },
        { status: 400 },
      );
    }

    if (name.length > MAX_NAME_LENGTH) {
      return NextResponse.json(
        { error: `Name must be under ${MAX_NAME_LENGTH} characters.` },
        { status: 400 },
      );
    }

    if (!email || !validateEmail(email)) {
      return NextResponse.json(
        { error: "Please provide a valid email address." },
        { status: 400 },
      );
    }

    if (message.length < MIN_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message must be at least ${MIN_MESSAGE_LENGTH} characters.` },
        { status: 400 },
      );
    }

    if (message.length > MAX_MESSAGE_LENGTH) {
      return NextResponse.json(
        { error: `Message must be under ${MAX_MESSAGE_LENGTH} characters.` },
        { status: 400 },
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const toEmail = process.env.CONTACT_TO_EMAIL;

    if (!apiKey || !toEmail) {
      console.error("Contact API error: email service is not configured.");
      return NextResponse.json(
        {
          error:
            "Contact service is not configured. Please try reaching out directly via email.",
        },
        { status: 500 },
      );
    }

    const resend = new Resend(apiKey);
    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeMessage = escapeHtml(message);

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: toEmail,
      replyTo: email,
      subject: `Portfolio Contact: ${name}`,
      html: `
        <div style="font-family: system-ui, sans-serif; max-width: 600px; margin: 0 auto; background: #FAF9F6; color: #18181B; padding: 32px; border: 1px solid #E5E2DC; border-radius: 8px;">
          <h2 style="color: #3730A3; margin-bottom: 20px; font-size: 18px;">New Contact Form Submission</h2>
          <div style="background: #FFFFFF; border: 1px solid #E5E2DC; border-radius: 6px; padding: 16px; margin-bottom: 16px;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr style="border-bottom: 1px solid #E5E2DC;">
                <td style="padding: 8px 0; color: #71717A; font-size: 13px; width: 80px;">Name</td>
                <td style="padding: 8px 0; color: #18181B; font-weight: 600;">${safeName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #71717A; font-size: 13px;">Email</td>
                <td style="padding: 8px 0; color: #18181B;">${safeEmail}</td>
              </tr>
            </table>
          </div>
          <div style="background: #FFFFFF; border: 1px solid #E5E2DC; border-radius: 6px; padding: 16px;">
            <p style="color: #71717A; font-size: 12px; margin-bottom: 8px;">MESSAGE</p>
            <p style="color: #52525B; line-height: 1.65; white-space: pre-wrap; margin: 0;">${safeMessage}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      console.error("Resend delivery error.");
      return NextResponse.json(
        { error: "Failed to send email. Please try again." },
        { status: 500 },
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch {
    console.error("Contact API unexpected error.");
    return NextResponse.json(
      { error: "Internal server error." },
      { status: 500 },
    );
  }
}

import { NextRequest, NextResponse } from "next/server";
import { contactFormSchema, sanitiseForLog } from "@/lib/validations";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * In-memory rate limiting — max 5 requests per 10 minutes per IP.
 * Cleared periodically to avoid unbounded memory growth.
 * NOTE: In a multi-instance deployment, replace with Redis or Upstash.
 */
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX = 5;
const rateLimitMap = new Map<string, number[]>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim();
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp.trim();
  return "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entries = rateLimitMap.get(ip) ?? [];
  const recent = entries.filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (recent.length >= RATE_LIMIT_MAX) {
    rateLimitMap.set(ip, recent);
    return true;
  }
  recent.push(now);
  rateLimitMap.set(ip, recent);
  return false;
}

// Garbage collect stale entries every 5 minutes
let lastGc = Date.now();
function maybeGc() {
  const now = Date.now();
  if (now - lastGc < 5 * 60 * 1000) return;
  lastGc = now;
  const cutoff = now - RATE_LIMIT_WINDOW_MS;
  for (const [ip, entries] of rateLimitMap.entries()) {
    const recent = entries.filter((t) => t > cutoff);
    if (recent.length === 0) {
      rateLimitMap.delete(ip);
    } else {
      rateLimitMap.set(ip, recent);
    }
  }
}

/**
 * POST /api/contact
 * Validates and processes a contact form submission.
 *
 * Production email integration:
 *   import { Resend } from "resend";
 *   const resend = new Resend(process.env.RESEND_API_KEY);
 *   await resend.emails.send({
 *     from: process.env.CONTACT_EMAIL_FROM ?? "website@manala-inc.co.za",
 *     to: process.env.CONTACT_EMAIL_TO ?? "info@manala-inc.co.za",
 *     subject: `New website enquiry — ${practiceAreaLabel}`,
 *     replyTo: values.email,
 *     text: `Name: ${values.fullName}\nEmail: ${values.email}\nPhone: ${values.phone}\n...`,
 *   });
 */
export async function POST(req: NextRequest) {
  try {
    return await handlePost(req);
  } catch (err) {
    console.error("[contact] Unhandled error processing enquiry:", err);
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not process your enquiry due to a server error. Please try again later or email us directly at info@manala-inc.co.za.",
      },
      { status: 500 }
    );
  }
}

async function handlePost(req: NextRequest) {
  maybeGc();

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Too many enquiries have been submitted from your network. Please try again later or contact us directly by phone or email.",
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { success: false, message: "Invalid request body." },
      { status: 400 }
    );
  }

  // Honeypot: if `company_website` is non-empty, silently succeed without
  // doing anything (do not tip off the bot).
  if (
    body &&
    typeof body === "object" &&
    "company_website" in body &&
    typeof (body as Record<string, unknown>).company_website === "string" &&
    ((body as Record<string, unknown>).company_website as string).trim().length > 0
  ) {
    // Pretend success
    return NextResponse.json({
      success: true,
      message: "Thank you for your enquiry. We will be in touch shortly.",
    });
  }

  const parsed = contactFormSchema.safeParse(body);
  if (!parsed.success) {
    const errors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0]?.toString() ?? "_";
      if (!errors[key]) errors[key] = issue.message;
    }
    return NextResponse.json(
      { success: false, message: "Please check the form and try again.", errors },
      { status: 400 }
    );
  }

  const values = parsed.data;

  // Redacted logging — do not log full summary or contact details in plaintext.
  // Email/phone are partially masked. This is for monitoring only.
  const maskedEmail = values.email.replace(/(^.).+(@.*)/, "$1***$2");
  const maskedPhone = values.phone.replace(/\d(?=\d{2})/g, "*");
  console.log("[contact] New enquiry received", {
    name: sanitiseForLog(values.fullName, 60),
    email: maskedEmail,
    phone: maskedPhone,
    organisation: sanitiseForLog(values.organisation, 60),
    practiceArea: values.practiceArea,
    preferredContactMethod: values.preferredContactMethod,
    summaryLength: values.summary.length,
    ip,
    timestamp: new Date().toISOString(),
  });

  // --- Email delivery integration point ---
  // In production, send the enquiry via Resend / SendGrid here using
  // process.env.RESEND_API_KEY and process.env.CONTACT_EMAIL_TO.
  // The integration is intentionally NOT enabled in this dev build so that
  // submissions are accepted and logged without requiring an email provider.
  try {
    if (process.env.RESEND_API_KEY) {
      // Dynamically import Resend only when a key is present
      // const { Resend } = await import("resend");
      // const resend = new Resend(process.env.RESEND_API_KEY);
      // await resend.emails.send({ ... });
      console.log("[contact] RESEND_API_KEY is set — email delivery would run here.");
    } else {
      console.log("[contact] No RESEND_API_KEY — enquiry logged only (dev mode).");
    }
  } catch (err) {
    console.error("[contact] Email delivery failed:", err);
    // We still return success to the user; the enquiry is logged.
  }

  return NextResponse.json({
    success: true,
    message: "Thank you for your enquiry. We will be in touch shortly.",
  });
}

export function GET() {
  return NextResponse.json(
    { success: false, message: "Method not allowed. Use POST." },
    { status: 405 }
  );
}

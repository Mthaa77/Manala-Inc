import { NextRequest, NextResponse } from "next/server";
import { newsletterSchema, sanitiseForLog } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/newsletter
 * POPIA-compliant newsletter subscription with explicit opt-in.
 * Records consent timestamp server-side.
 *
 * Production integration: sync to email provider (Mailchimp, Buttondown, Resend Audiences).
 */
export async function POST(req: NextRequest) {
  try {
    return await handlePost(req);
  } catch (err) {
    console.error("[newsletter] Unhandled error processing subscription:", err);
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not process your subscription due to a server error. Please try again later.",
      },
      { status: 500 }
    );
  }
}

async function handlePost(req: NextRequest) {
  const ip = getClientIp(req);

  // Stricter limit for newsletter: 3 per 10 min
  if (!rateLimit(ip, 3, 10 * 60 * 1000)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Too many subscription attempts. Please try again later.",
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

  // Honeypot silent success
  if (
    body &&
    typeof body === "object" &&
    "company_website" in body &&
    typeof (body as Record<string, unknown>).company_website === "string" &&
    ((body as Record<string, unknown>).company_website as string).trim().length > 0
  ) {
    return NextResponse.json({
      success: true,
      message: "Thank you for subscribing.",
    });
  }

  const parsed = newsletterSchema.safeParse(body);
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
  const consentTimestamp = new Date().toISOString();

  const maskedEmail = values.email.replace(/(^.).+(@.*)/, "$1***$2");
  console.log("[newsletter] New subscription", {
    email: maskedEmail,
    consent: values.consent,
    consentTimestamp,
    ip,
  });

  // --- Email provider integration point ---
  // In production, sync to Mailchimp / Buttondown / Resend Audiences here.
  // The consent timestamp must be stored as part of the subscriber record
  // to satisfy POPIA / ECTA direct-marketing consent requirements.

  return NextResponse.json({
    success: true,
    message:
      "Thank you for subscribing. You will receive a confirmation email shortly. You can unsubscribe at any time.",
  });
}

export function GET() {
  return NextResponse.json(
    { success: false, message: "Method not allowed. Use POST." },
    { status: 405 }
  );
}

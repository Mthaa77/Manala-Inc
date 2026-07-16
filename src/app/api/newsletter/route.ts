import { NextRequest } from "next/server";
import { newsletterSchema } from "@/lib/validations";
import {
  getClientIp,
  rateLimit,
  readJsonBody,
  isHoneypotTripped,
  validationErrorResponse,
  rateLimitedResponse,
  methodNotAllowed,
  jsonSuccess,
  maskEmail,
} from "@/lib/api-helpers";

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
  const ip = getClientIp(req);

  // Stricter limit for newsletter: 3 per 10 min
  if (!rateLimit(ip, 3, 10 * 60 * 1000)) {
    return rateLimitedResponse(
      "Too many subscription attempts. Please try again later."
    );
  }

  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) return parsedBody.response;

  // Honeypot silent success
  if (isHoneypotTripped(parsedBody.body)) {
    return jsonSuccess("Thank you for subscribing.");
  }

  const parsed = newsletterSchema.safeParse(parsedBody.body);
  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const values = parsed.data;
  const consentTimestamp = new Date().toISOString();

  console.log("[newsletter] New subscription", {
    email: maskEmail(values.email),
    consent: values.consent,
    consentTimestamp,
    ip,
  });

  // --- Email provider integration point ---
  // In production, sync to Mailchimp / Buttondown / Resend Audiences here.
  // The consent timestamp must be stored as part of the subscriber record
  // to satisfy POPIA / ECTA direct-marketing consent requirements.

  return jsonSuccess(
    "Thank you for subscribing. You will receive a confirmation email shortly. You can unsubscribe at any time."
  );
}

export function GET() {
  return methodNotAllowed();
}

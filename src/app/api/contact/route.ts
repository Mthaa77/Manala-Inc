import { NextRequest } from "next/server";
import { contactFormSchema, sanitiseForLog } from "@/lib/validations";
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
  maskPhone,
} from "@/lib/api-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
  const ip = getClientIp(req);
  if (!rateLimit(ip, 5, 10 * 60 * 1000)) {
    return rateLimitedResponse(
      "Too many enquiries have been submitted from your network. Please try again later or contact us directly by phone or email."
    );
  }

  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) return parsedBody.response;

  // Honeypot: silently succeed without doing anything (do not tip off the bot).
  if (isHoneypotTripped(parsedBody.body)) {
    return jsonSuccess(
      "Thank you for your enquiry. We will be in touch shortly."
    );
  }

  const parsed = contactFormSchema.safeParse(parsedBody.body);
  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const values = parsed.data;

  // Redacted logging — do not log full summary or contact details in plaintext.
  // Email/phone are partially masked. This is for monitoring only.
  console.log("[contact] New enquiry received", {
    name: sanitiseForLog(values.fullName, 60),
    email: maskEmail(values.email),
    phone: maskPhone(values.phone),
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

  return jsonSuccess(
    "Thank you for your enquiry. We will be in touch shortly."
  );
}

export function GET() {
  return methodNotAllowed();
}

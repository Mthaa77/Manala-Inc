import { NextResponse } from "next/server";
import type { z } from "zod";

export { getClientIp, rateLimit } from "./rate-limit";

/**
 * Shared helpers for the public form-submission API routes
 * (contact, newsletter, call-back). These endpoints all follow the same
 * shape: rate-limit → parse JSON → honeypot check → Zod validation → respond.
 */

const HONEYPOT_FIELD = "company_website";

/** Standard success payload. */
export function jsonSuccess(message: string) {
  return NextResponse.json({ success: true, message });
}

/** Standard failure payload with an optional field-error map. */
export function jsonError(
  message: string,
  status: number,
  errors?: Record<string, string>
) {
  return NextResponse.json(
    errors ? { success: false, message, errors } : { success: false, message },
    { status }
  );
}

/** 429 response for rate-limited requests. */
export function rateLimitedResponse(message: string) {
  return jsonError(message, 429);
}

/** 405 response for unsupported methods (these routes are POST-only). */
export function methodNotAllowed() {
  return jsonError("Method not allowed. Use POST.", 405);
}

/**
 * Reads and JSON-parses the request body.
 * Returns `{ ok: false }` (with a 400 response) if the body is not valid JSON.
 */
export async function readJsonBody(
  req: Request
): Promise<{ ok: true; body: unknown } | { ok: false; response: NextResponse }> {
  try {
    return { ok: true, body: await req.json() };
  } catch {
    return { ok: false, response: jsonError("Invalid request body.", 400) };
  }
}

/**
 * Honeypot detection — bots fill in the hidden `company_website` field.
 * Returns true when the field is present and non-empty.
 */
export function isHoneypotTripped(body: unknown): boolean {
  if (!body || typeof body !== "object" || !(HONEYPOT_FIELD in body)) {
    return false;
  }
  const value = (body as Record<string, unknown>)[HONEYPOT_FIELD];
  return typeof value === "string" && value.trim().length > 0;
}

/** Flattens Zod issues into a `{ field: firstMessage }` map. */
export function zodErrorMap(error: z.ZodError): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0]?.toString() ?? "_";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}

/** Standard 400 response for a failed Zod validation. */
export function validationErrorResponse(error: z.ZodError) {
  return jsonError("Please check the form and try again.", 400, zodErrorMap(error));
}

/** Partially masks an email address for safe logging, e.g. `j***@example.com`. */
export function maskEmail(email: string): string {
  return email.replace(/(^.).+(@.*)/, "$1***$2");
}

/** Partially masks a phone number for safe logging, keeping the last two digits. */
export function maskPhone(phone: string): string {
  return phone.replace(/\d(?=\d{2})/g, "*");
}

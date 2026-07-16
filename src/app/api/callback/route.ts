import { NextRequest } from "next/server";
import { callBackSchema, sanitiseForLog } from "@/lib/validations";
import {
  getClientIp,
  rateLimit,
  readJsonBody,
  isHoneypotTripped,
  validationErrorResponse,
  rateLimitedResponse,
  methodNotAllowed,
  jsonSuccess,
  maskPhone,
} from "@/lib/api-helpers";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/callback
 * Lightweight call-back request from the "Request a Call Back" modal.
 */
export async function POST(req: NextRequest) {
  const ip = getClientIp(req);

  if (!rateLimit(ip, 5, 10 * 60 * 1000)) {
    return rateLimitedResponse(
      "Too many requests from your network. Please try again later or call us directly."
    );
  }

  const parsedBody = await readJsonBody(req);
  if (!parsedBody.ok) return parsedBody.response;

  // Honeypot
  if (isHoneypotTripped(parsedBody.body)) {
    return jsonSuccess(
      "Thank you. We will call you back during the next business day."
    );
  }

  const parsed = callBackSchema.safeParse(parsedBody.body);
  if (!parsed.success) {
    return validationErrorResponse(parsed.error);
  }

  const values = parsed.data;
  console.log("[callback] New call-back request", {
    name: sanitiseForLog(values.name, 60),
    phone: maskPhone(values.phone),
    preferredTime: values.preferredTime,
    topic: sanitiseForLog(values.topic, 120),
    ip,
    timestamp: new Date().toISOString(),
  });

  return jsonSuccess(
    "Thank you. We will call you back during the next business day within your preferred time window."
  );
}

export function GET() {
  return methodNotAllowed();
}

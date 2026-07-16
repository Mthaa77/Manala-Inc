import { NextRequest, NextResponse } from "next/server";
import { callBackSchema, sanitiseForLog } from "@/lib/validations";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/callback
 * Lightweight call-back request from the "Request a Call Back" modal.
 */
export async function POST(req: NextRequest) {
  try {
    return await handlePost(req);
  } catch (err) {
    console.error("[callback] Unhandled error processing call-back request:", err);
    return NextResponse.json(
      {
        success: false,
        message:
          "We could not process your request due to a server error. Please try again later or call us directly.",
      },
      { status: 500 }
    );
  }
}

async function handlePost(req: NextRequest) {
  const ip = getClientIp(req);

  if (!rateLimit(ip, 5, 10 * 60 * 1000)) {
    return NextResponse.json(
      {
        success: false,
        message:
          "Too many requests from your network. Please try again later or call us directly.",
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

  // Honeypot
  if (
    body &&
    typeof body === "object" &&
    "company_website" in body &&
    typeof (body as Record<string, unknown>).company_website === "string" &&
    ((body as Record<string, unknown>).company_website as string).trim().length > 0
  ) {
    return NextResponse.json({
      success: true,
      message: "Thank you. We will call you back during the next business day.",
    });
  }

  const parsed = callBackSchema.safeParse(body);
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
  const maskedPhone = values.phone.replace(/\d(?=\d{2})/g, "*");
  console.log("[callback] New call-back request", {
    name: sanitiseForLog(values.name, 60),
    phone: maskedPhone,
    preferredTime: values.preferredTime,
    topic: sanitiseForLog(values.topic, 120),
    ip,
    timestamp: new Date().toISOString(),
  });

  return NextResponse.json({
    success: true,
    message:
      "Thank you. We will call you back during the next business day within your preferred time window.",
  });
}

export function GET() {
  return NextResponse.json(
    { success: false, message: "Method not allowed. Use POST." },
    { status: 405 }
  );
}

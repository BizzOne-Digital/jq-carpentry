import { NextResponse, type NextRequest } from "next/server";
import { quoteSchema } from "@/lib/validation";
import { rateLimit, hash, seenRecently, forget } from "@/lib/rate-limit";
import { isEmailConfigured, sendQuoteNotification, sendCustomerConfirmation } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const FAIL = "We could not submit your request right now. Please call or WhatsApp us instead.";

const json = (body: object, status = 200, headers: Record<string, string> = {}) =>
  NextResponse.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

function clientIp(req: NextRequest) {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "unknown";
}

export async function POST(req: NextRequest) {
  // Reject cross-site form posts.
  const origin = req.headers.get("origin");
  if (origin && new URL(origin).host !== req.headers.get("host")) {
    return json({ ok: false, error: "Invalid request origin." }, 403);
  }
  if (!req.headers.get("content-type")?.includes("application/json")) {
    return json({ ok: false, error: "Unsupported content type." }, 415);
  }

  let body: unknown;
  try {
    const raw = await req.text();
    if (raw.length > 20_000) return json({ ok: false, error: "Request is too large." }, 413);
    body = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot: pretend success so bots learn nothing.
  if (body && typeof body === "object" && "company" in body && (body as { company?: unknown }).company) {
    return json({ ok: true });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const k = String(issue.path[0] ?? "form");
      fieldErrors[k] ??= issue.message;
    }
    return json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, 422);
  }
  const data = parsed.data;

  const ip = clientIp(req);
  const burst = rateLimit(`quote:ip:${ip}`, 3, 600);
  const daily = rateLimit(`quote:ip-day:${ip}`, 10, 86_400);
  if (!burst.allowed || !daily.allowed) {
    const retry = String(!burst.allowed ? burst.retryAfter : daily.retryAfter);
    return json({ ok: false, error: "Too many requests. Please wait a few minutes or contact us by phone." }, 429, { "Retry-After": retry });
  }

  if (!isEmailConfigured()) {
    console.error("[quote] SMTP is not configured; request could not be delivered.");
    return json({ ok: false, error: FAIL }, 503);
  }

  // Duplicate prevention: same email + service + message within 24 hours.
  const fingerprint = hash(`${data.email}|${data.service}|${data.message.toLowerCase().replace(/\s+/g, " ")}`);
  if (seenRecently(fingerprint, 86_400)) {
    return json({ ok: true, duplicate: true });
  }

  // No database: the business email IS the record, so success requires it to be delivered.
  try {
    const delivered = await sendQuoteNotification(data);
    if (!delivered) throw new Error("SMTP did not accept the notification");
  } catch (err) {
    forget(fingerprint);
    console.error("[quote] business notification failed:", (err as Error).message);
    return json({ ok: false, error: FAIL }, 502);
  }

  // Customer confirmation is a courtesy: failure is logged, the request still succeeded.
  try {
    await sendCustomerConfirmation(data);
  } catch (err) {
    console.error("[quote] customer confirmation failed:", (err as Error).message);
  }

  return json({ ok: true }, 200);
}

export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "POST" });
}

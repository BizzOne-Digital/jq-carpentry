import { NextResponse, type NextRequest } from "next/server";
import { quoteSchema } from "@/lib/validation";
import { connectToDatabase } from "@/lib/mongodb";
import { rateLimit, hash } from "@/lib/rate-limit";
import { sendQuoteNotification, sendCustomerConfirmation } from "@/lib/email";
import { QuoteRequest, type QuoteRequestDoc } from "@/models/QuoteRequest";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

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
    return json({ ok: true, emailSent: false });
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

  try {
    await connectToDatabase();
  } catch (err) {
    console.error("[quote] database connection failed:", (err as Error).message);
    return json({ ok: false, error: "We could not submit your request right now. Please call or WhatsApp us instead." }, 503);
  }

  try {
    const ip = clientIp(req);
    const [burst, daily] = await Promise.all([rateLimit(`quote:ip:${ip}`, 3, 600), rateLimit(`quote:ip-day:${ip}`, 10, 86_400)]);
    if (!burst.allowed || !daily.allowed) {
      const retry = String(!burst.allowed ? burst.retryAfter : daily.retryAfter);
      return json({ ok: false, error: "Too many requests. Please wait a few minutes or contact us by phone." }, 429, { "Retry-After": retry });
    }

    // Duplicate submission prevention: same email + same content within 24 hours.
    const fingerprint = hash(`${data.email}|${data.service}|${data.message.toLowerCase().replace(/\s+/g, " ")}`);
    const duplicate = await QuoteRequest.exists({ fingerprint, createdAt: { $gte: new Date(Date.now() - 86_400_000) } });
    if (duplicate) {
      return json({ ok: true, duplicate: true, emailSent: false });
    }

    const doc = await QuoteRequest.create({
      fullName: data.fullName,
      email: data.email,
      phone: data.phone,
      cityOrZip: data.cityOrZip || "",
      service: data.service as QuoteRequestDoc["service"],
      budget: data.budget || "",
      timeline: data.timeline || "",
      message: data.message,
      consent: data.consent,
      fingerprint,
    });

    // Optional email — submission is already saved, so failures are logged, not surfaced.
    let emailSent = false;
    try {
      emailSent = await sendQuoteNotification(data);
      if (emailSent) await QuoteRequest.updateOne({ _id: doc._id }, { $set: { emailNotified: true } });
    } catch (err) {
      console.error(`[quote] notification failed for request ${doc._id}:`, (err as Error).message);
    }
    try {
      await sendCustomerConfirmation(data);
    } catch (err) {
      console.error(`[quote] customer confirmation failed for request ${doc._id}:`, (err as Error).message);
    }

    return json({ ok: true, emailSent }, 201);
  } catch (err) {
    console.error("[quote] save failed:", (err as Error).message);
    return json({ ok: false, error: "We could not submit your request right now. Please call or WhatsApp us instead." }, 500);
  }
}

export function GET() {
  return json({ ok: false, error: "Method not allowed." }, 405, { Allow: "POST" });
}

import "server-only";
import { createHash } from "node:crypto";

/**
 * Lightweight in-memory limiter (no database). On serverless it is per-instance,
 * so it is best-effort: it stops bursts and double-clicks, not determined abuse.
 */
const hits = new Map<string, { count: number; resetAt: number }>();

export const hash = (v: string) => createHash("sha256").update(v).digest("hex");

function sweep(now: number) {
  if (hits.size < 5000) return;
  for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
}

export function rateLimit(identifier: string, limit: number, windowSeconds: number) {
  const now = Date.now();
  sweep(now);
  const key = hash(`${identifier}:${windowSeconds}`);
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
    return { allowed: true, retryAfter: 0 };
  }
  entry.count += 1;
  return { allowed: entry.count <= limit, retryAfter: Math.ceil((entry.resetAt - now) / 1000) };
}

/** Returns true if this fingerprint was already seen within the window, and records it. */
export function seenRecently(fingerprint: string, windowSeconds: number) {
  const now = Date.now();
  const key = `dup:${fingerprint}`;
  const entry = hits.get(key);
  if (entry && entry.resetAt > now) return true;
  hits.set(key, { count: 1, resetAt: now + windowSeconds * 1000 });
  return false;
}

/** Forget a fingerprint (e.g. when sending failed, so the user can retry). */
export function forget(fingerprint: string) {
  hits.delete(`dup:${fingerprint}`);
}

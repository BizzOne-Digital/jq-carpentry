import "server-only";
import mongoose, { Schema, type Model } from "mongoose";
import { createHash } from "node:crypto";

/**
 * Persistent fixed-window rate limiter stored in MongoDB, so limits hold across
 * serverless instances. A TTL index removes expired windows automatically.
 */
interface RateDoc {
  key: string;
  count: number;
  expiresAt: Date;
}

const RateSchema = new Schema<RateDoc>(
  {
    key: { type: String, required: true, unique: true },
    count: { type: Number, default: 0 },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
  },
  { versionKey: false }
);

const RateLimit: Model<RateDoc> =
  (mongoose.models.RateLimit as Model<RateDoc>) || mongoose.model<RateDoc>("RateLimit", RateSchema);

export const hash = (v: string) => createHash("sha256").update(v).digest("hex");

export async function rateLimit(identifier: string, limit: number, windowSeconds: number) {
  const windowStart = Math.floor(Date.now() / 1000 / windowSeconds) * windowSeconds;
  const key = `${hash(identifier)}:${windowSeconds}:${windowStart}`;
  const doc = await RateLimit.findOneAndUpdate(
    { key },
    { $inc: { count: 1 }, $setOnInsert: { expiresAt: new Date((windowStart + windowSeconds) * 1000) } },
    { upsert: true, new: true, projection: { count: 1 } }
  ).lean();
  const count = doc?.count ?? 1;
  return { allowed: count <= limit, remaining: Math.max(0, limit - count), retryAfter: windowStart + windowSeconds - Math.floor(Date.now() / 1000) };
}

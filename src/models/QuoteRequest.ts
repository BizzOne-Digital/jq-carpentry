import mongoose, { Schema, type InferSchemaType, type Model } from "mongoose";

const QuoteRequestSchema = new Schema(
  {
    fullName: { type: String, required: true, trim: true, minlength: 2, maxlength: 100 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 160 },
    phone: { type: String, required: true, trim: true, maxlength: 25 },
    cityOrZip: { type: String, trim: true, maxlength: 80, default: "" },
    service: {
      type: String,
      required: true,
      enum: ["kitchen-remodeling", "bathroom-remodeling", "tile-installation", "custom-cabinets", "other"],
    },
    budget: { type: String, trim: true, maxlength: 40, default: "" },
    timeline: { type: String, trim: true, maxlength: 40, default: "" },
    message: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
    consent: { type: Boolean, required: true, validate: (v: boolean) => v === true },
    /** SHA-256 of normalized content, used to block duplicate submissions. */
    fingerprint: { type: String, required: true, select: false },
    emailNotified: { type: Boolean, default: false },
  },
  { timestamps: true, versionKey: false }
);

QuoteRequestSchema.index({ createdAt: -1 });
QuoteRequestSchema.index({ email: 1, createdAt: -1 });
QuoteRequestSchema.index({ fingerprint: 1, createdAt: -1 });

export type QuoteRequestDoc = InferSchemaType<typeof QuoteRequestSchema>;

export const QuoteRequest: Model<QuoteRequestDoc> =
  (mongoose.models.QuoteRequest as Model<QuoteRequestDoc>) ||
  mongoose.model<QuoteRequestDoc>("QuoteRequest", QuoteRequestSchema);

import { z } from "zod";
import { budgetOptions, serviceOptions, timelineOptions } from "@/config/services";

const serviceValues = serviceOptions.map((o) => o.value) as [string, ...string[]];

/** Collapse whitespace and strip control characters / angle brackets. */
export const clean = (v: string) =>
  v.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").replace(/[<>]/g, "").trim();

const text = (min: number, max: number, msg: string) =>
  z.string().transform(clean).pipe(z.string().min(min, msg).max(max, `Please keep this under ${max} characters.`));

const optionalText = (max: number) =>
  z.string().transform(clean).pipe(z.string().max(max)).optional().or(z.literal(""));

export const quoteSchema = z.object({
  fullName: text(2, 100, "Please enter your full name."),
  email: z.string().trim().toLowerCase().pipe(z.email("Please enter a valid email address.").max(160)),
  phone: z
    .string()
    .trim()
    .max(25)
    .refine((v) => v.replace(/\D/g, "").length >= 10, "Please enter a valid phone number."),
  cityOrZip: optionalText(80),
  service: z.enum(serviceValues, { message: "Please choose a service." }),
  budget: z.enum([...budgetOptions, ""]).optional(),
  timeline: z.enum([...timelineOptions, ""]).optional(),
  message: text(10, 3000, "Please share a few details about your project (at least 10 characters)."),
  consent: z.literal(true, { message: "Please confirm we may contact you about this request." }),
  /** Honeypot — must stay empty. */
  company: z.string().max(0).optional().or(z.literal("")),
});

export type QuoteInput = z.input<typeof quoteSchema>;
export type QuoteData = z.output<typeof quoteSchema>;

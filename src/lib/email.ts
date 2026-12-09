import "server-only";
import nodemailer from "nodemailer";
import type { QuoteData } from "./validation";
import { serviceOptions } from "@/config/services";
import { business } from "@/config/business";

export function isEmailConfigured() {
  const e = process.env;
  return Boolean(e.SMTP_HOST && e.SMTP_USER && e.SMTP_PASS && e.FROM_EMAIL && e.QUOTE_NOTIFICATION_EMAIL);
}

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

/** Returns true only when the SMTP server accepted the message. */
export async function sendQuoteNotification(q: QuoteData): Promise<boolean> {
  if (!isEmailConfigured()) return false;
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
  const service = serviceOptions.find((o) => o.value === q.service)?.label ?? q.service;
  const rows: [string, string][] = [
    ["Name", q.fullName],
    ["Email", q.email],
    ["Phone", q.phone],
    ["City / ZIP", q.cityOrZip || "—"],
    ["Service", service],
    ["Budget", q.budget || "—"],
    ["Timeline", q.timeline || "—"],
  ];
  const html = `<h2>New quote request — ${esc(business.name)}</h2>
<table cellpadding="6" style="border-collapse:collapse">${rows
    .map(([k, v]) => `<tr><td><strong>${k}</strong></td><td>${esc(v)}</td></tr>`)
    .join("")}</table>
<h3>Project details</h3><p style="white-space:pre-wrap">${esc(q.message)}</p>`;
  const info = await transporter.sendMail({
    from: process.env.FROM_EMAIL,
    to: process.env.QUOTE_NOTIFICATION_EMAIL,
    replyTo: q.email,
    subject: `New quote request: ${service} — ${q.fullName}`,
    text: rows.map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nProject details:\n${q.message}`,
    html,
  });
  return info.accepted.length > 0;
}

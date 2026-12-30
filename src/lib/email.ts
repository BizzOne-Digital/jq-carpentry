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

function transport() {
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });
}

const serviceLabel = (v: string) => serviceOptions.find((o) => o.value === v)?.label ?? v;

/** Returns true only when the SMTP server accepted the message. */
export async function sendQuoteNotification(q: QuoteData): Promise<boolean> {
  if (!isEmailConfigured()) return false;
  const transporter = transport();
  const service = serviceLabel(q.service);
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

/** Confirmation to the customer. Returns true only when the SMTP server accepted it. */
export async function sendCustomerConfirmation(q: QuoteData): Promise<boolean> {
  if (!isEmailConfigured()) return false;
  const service = serviceLabel(q.service);
  const firstName = q.fullName.split(/\s+/)[0];
  const text = `Hi ${firstName},

Thank you for reaching out to ${business.name}. We have received your quote request for ${service}, and we look forward to discussing your project.

We will review your details and contact you soon to talk about next steps.

Need to reach us sooner?
Phone: ${business.phoneDisplay}
WhatsApp: ${business.whatsappUrl}

Your request summary
Service: ${service}
Phone: ${q.phone}${q.cityOrZip ? `\nCity / ZIP: ${q.cityOrZip}` : ""}${q.timeline ? `\nTimeline: ${q.timeline}` : ""}

Project details:
${q.message}

Thank you,
${business.name}`;

  const gold = "#B58A3C";
  const html = `<!DOCTYPE html><html><body style="margin:0;background:#F8F6F2;font-family:Arial,Helvetica,sans-serif;color:#101820">
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F6F2;padding:24px 12px"><tr><td align="center">
<table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #E5E3DF">
<tr><td style="background:#101E2C;padding:22px 28px;color:#ffffff;font-size:20px;font-weight:bold">JQ CARPENTRY <span style="color:#E8C483">LLC</span></td></tr>
<tr><td style="padding:28px;font-size:15px;line-height:1.6;color:#555B61">
<p style="margin:0 0 14px;color:#101820;font-size:18px;font-weight:bold">Thank you, ${esc(firstName)}. We received your request.</p>
<p style="margin:0 0 14px">Thank you for reaching out to ${esc(business.name)}. Your quote request for <strong style="color:#101820">${esc(service)}</strong> has been received, and we look forward to discussing your project.</p>
<p style="margin:0 0 20px">We will review your details and contact you soon to talk about next steps.</p>
<table width="100%" cellpadding="0" cellspacing="0" style="background:#F8F6F2;border-radius:6px;margin:0 0 20px"><tr><td style="padding:16px 18px;font-size:14px">
<p style="margin:0 0 8px;color:${gold};font-size:12px;font-weight:bold;letter-spacing:2px;text-transform:uppercase">Your request</p>
<p style="margin:0">Service: <strong style="color:#101820">${esc(service)}</strong></p>
${q.timeline ? `<p style="margin:4px 0 0">Timeline: ${esc(q.timeline)}</p>` : ""}
<p style="margin:10px 0 0;white-space:pre-wrap">${esc(q.message)}</p>
</td></tr></table>
<p style="margin:0 0 18px">Need to reach us sooner?</p>
<a href="tel:${business.phoneE164}" style="display:inline-block;background:${gold};color:#ffffff;text-decoration:none;font-weight:bold;padding:12px 20px;border-radius:6px;margin:0 8px 8px 0">Call ${esc(business.phoneDisplay)}</a>
<a href="${business.whatsappUrl}" style="display:inline-block;border:1px solid ${gold};color:${gold};text-decoration:none;font-weight:bold;padding:11px 20px;border-radius:6px;margin:0 0 8px">Chat on WhatsApp</a>
</td></tr>
<tr><td style="padding:16px 28px;border-top:1px solid #E5E3DF;font-size:12px;color:#888">${esc(business.name)} &middot; Kitchen &amp; Bathroom Remodeling &middot; Tile &middot; Custom Cabinets<br>You received this email because you requested a quote on our website.</td></tr>
</table></td></tr></table></body></html>`;

  const info = await transport().sendMail({
    from: process.env.FROM_EMAIL,
    to: q.email,
    replyTo: process.env.QUOTE_NOTIFICATION_EMAIL,
    subject: `We received your quote request – ${business.name}`,
    text,
    html,
  });
  return info.accepted.length > 0;
}

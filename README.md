# JQ Carpentry LLC — Website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Motion · Zod · React Hook Form · Nodemailer (SMTP)

Five public pages (`/`, `/about`, `/services`, `/testimonials`, `/contact`) plus `POST /api/quote`, which emails quote requests. No database, admin panel, login, CMS or payments.

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in the SMTP settings
npm run dev                  # http://localhost:3000
```

Checks: `npm run typecheck` · `npm run lint` · `npm run build`

## Environment variables

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://jqcarpentry.com` — used for canonical URLs, sitemap, schema. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`, `QUOTE_NOTIFICATION_EMAIL` | Yes | Gmail: `smtp.gmail.com`, port 587, `SMTP_SECURE=false`, app password in `SMTP_PASS`. Without these the form cannot deliver quotes. |

## Deploy to Vercel

1. Push this folder to a Git repo (`.env.local` is git-ignored — never commit it).
2. Import the repo in Vercel (framework auto-detected).
3. Add the environment variables above under Project → Settings → Environment Variables.
4. Deploy, then add `jqcarpentry.com` under Project → Domains. The domain is registered at Wix: in Wix DNS, point the `A` record to Vercel's IP and `www` CNAME to `cname.vercel-dns.com` as shown in Vercel.

## Where to edit content

All content is static TypeScript — no database reads for page content.

| File | What it controls |
|---|---|
| `src/config/business.ts` | Name, phone, email, WhatsApp, service area |
| `src/config/services.ts` | Services, sub-services, FAQ, form dropdown options |
| `src/config/testimonials.ts` | Reviews (empty = "coming soon" state) |
| `src/config/images.ts` | Photo paths and alt text, gallery |
| `public/images/**` | Photos (WebP), logo and favicon |

## Quote form pipeline (email only, no database)

Client validation (Zod + RHF) → `POST /api/quote` → origin/content-type/size checks → honeypot → server Zod validation and sanitizing → in-memory rate limit (3 per 10 min, 10 per day per IP; best-effort per serverless instance) → duplicate check (same email + service + message within 24h) → **alert email to `QUOTE_NOTIFICATION_EMAIL`** → confirmation email to the customer.

The business alert email is the only record of a quote, so the form reports success only if that email is accepted by the SMTP server. If it fails, the visitor is asked to call or WhatsApp instead. A failed customer confirmation is logged but does not fail the request. API responses never contain customer data.

## Pre-launch checklist (needs client confirmation)

- [x] **Email address** — corrected to `jqcarpentryllc44@gmail.com` (confirmed by client).
- [ ] **Service area** — "Raleigh, NC & Surrounding Areas" is provisional. Once confirmed, set `serviceAreaConfirmed: true` (adds `areaServed` to schema) and add Raleigh keywords to page metadata.
- [ ] **Sub-service lists** on the Services page are proposed — confirm.
- [ ] **Testimonials** — add only real, approved reviews to `testimonials.ts`.
- [ ] **Photos** — current images are Unsplash stock (labeled "design inspiration"). Swap for real project photos at the same paths and sizes.
- [ ] **Logo** — original SVG built from the reference. Replace with the official logo if provided.
- [x] SMTP set up with a Gmail app password for jqcarpentryllc44@gmail.com.
- [ ] Test one live submission: check the alert in the client inbox and the confirmation in the tester inbox.

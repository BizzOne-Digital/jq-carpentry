# JQ Carpentry LLC — Website

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · MongoDB Atlas + Mongoose · Motion · Zod · React Hook Form · Nodemailer

Five public pages (`/`, `/about`, `/services`, `/testimonials`, `/contact`) plus `POST /api/quote` for quote requests. No admin panel, login, CMS or payments.

## Local setup

```bash
npm install
cp .env.example .env.local   # fill in MONGODB_URI (SMTP is optional)
npm run dev                  # http://localhost:3000
```

Checks: `npm run typecheck` · `npm run lint` · `npm run build`

## Environment variables

| Variable | Required | Notes |
|---|---|---|
| `MONGODB_URI` | Yes | Atlas connection string. Server-side only. |
| `NEXT_PUBLIC_SITE_URL` | Yes | `https://jqcarpentry.com` — used for canonical URLs, sitemap, schema. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `FROM_EMAIL`, `QUOTE_NOTIFICATION_EMAIL` | No | Email alerts turn on only when all are set. Quotes are saved either way. |

## Deploy to Vercel

1. Push this folder to a Git repo (`.env.local` is git-ignored — never commit it).
2. Import the repo in Vercel (framework auto-detected).
3. Add the environment variables above under Project → Settings → Environment Variables.
4. In MongoDB Atlas → Network Access, allow Vercel (`0.0.0.0/0`, or Vercel's static IPs on paid plans).
5. Deploy, then add `jqcarpentry.com` under Project → Domains. The domain is registered at Wix: in Wix DNS, point the `A` record to Vercel's IP and `www` CNAME to `cname.vercel-dns.com` as shown in Vercel.

## Where to edit content

All content is static TypeScript — no database reads for page content.

| File | What it controls |
|---|---|
| `src/config/business.ts` | Name, phone, email, WhatsApp, service area |
| `src/config/services.ts` | Services, sub-services, FAQ, form dropdown options |
| `src/config/testimonials.ts` | Reviews (empty = "coming soon" state) |
| `src/config/images.ts` | Photo paths and alt text, gallery |
| `public/images/**` | Photos (WebP), logo and favicon |

## Quote form pipeline

Client validation (Zod + RHF) → `POST /api/quote` → origin/content-type/size checks → honeypot → server Zod validation and sanitizing → MongoDB-backed rate limit (3 per 10 min, 10 per day per IP; persists across serverless instances, TTL auto-cleanup) → duplicate check (same email + service + message within 24h) → save `QuoteRequest` → optional email. If email fails, the saved request is kept and the failure is logged. API responses never contain customer data or raw DB errors. Submissions are viewed in MongoDB Atlas (Data Explorer → `quoterequests`).

## Pre-launch checklist (needs client confirmation)

- [ ] **Email address** — brief says `jqcarpentryllc44@gmsil.com`. "gmsil" looks like a typo of "gmail". Confirm, then update `business.ts`.
- [ ] **Service area** — "Raleigh, NC & Surrounding Areas" is provisional. Once confirmed, set `serviceAreaConfirmed: true` (adds `areaServed` to schema) and add Raleigh keywords to page metadata.
- [ ] **Sub-service lists** on the Services page are proposed — confirm.
- [ ] **Testimonials** — add only real, approved reviews to `testimonials.ts`.
- [ ] **Photos** — current images are Unsplash stock (labeled "design inspiration"). Swap for real project photos at the same paths and sizes.
- [ ] **Logo** — original SVG built from the reference. Replace with the official logo if provided.
- [ ] Set up SMTP (e.g. Google Workspace / Resend SMTP) and test one live submission.

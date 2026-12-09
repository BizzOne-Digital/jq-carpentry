/**
 * Single source of truth for business details.
 * NOTE: Email and service area are as provided by the client brief.
 * Confirm both with the client before launch (see README "Pre-launch checklist").
 */
export const business = {
  name: "JQ Carpentry LLC",
  shortName: "JQ Carpentry",
  contactPerson: "Johan",
  phoneDisplay: "(704) 621-3201",
  phoneE164: "+17046213201",
  email: "jqcarpentryllc44@gmsil.com",
  domain: "jqcarpentry.com",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://jqcarpentry.com",
  whatsappUrl: "https://wa.me/17046213201",
  /** Provisional — keep configurable until the client confirms. */
  serviceArea: "Raleigh, NC & Surrounding Areas",
  serviceAreaConfirmed: false,
  tagline: "Remodel. Build. Install.",
  description:
    "Kitchen and bathroom remodeling, professional tile installation, and custom cabinet building and installation.",
} as const;

export const links = {
  tel: `tel:${business.phoneE164}`,
  mailto: `mailto:${business.email}`,
  whatsapp: business.whatsappUrl,
  quote: "/contact#quote",
} as const;

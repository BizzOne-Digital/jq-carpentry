import type { Metadata } from "next";
import { business } from "@/config/business";
import { services } from "@/config/services";

export function pageMetadata({ title, description, path, image = "/images/hero/kitchen-desktop.webp" }: { title: string; description: string; path: string; image?: string }): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: business.name,
      title,
      description,
      locale: "en_US",
      images: [{ url: image, width: 1200, height: 630, alt: business.name }],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

/** Only verified details — no ratings, hours, or licences. */
export function businessJsonLd() {
  const url = business.siteUrl;
  return {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "@id": `${url}/#business`,
    name: business.name,
    url,
    telephone: business.phoneE164,
    email: business.email,
    logo: `${url}/images/branding/logo.svg`,
    image: `${url}/images/hero/kitchen-desktop.webp`,
    description: business.description,
    priceRange: "Custom quote",
    ...(business.serviceAreaConfirmed ? { areaServed: business.serviceArea } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Remodeling & Carpentry Services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.summary, url: `${url}/services#${s.slug}` },
      })),
    },
  };
}

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

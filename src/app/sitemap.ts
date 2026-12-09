import type { MetadataRoute } from "next";
import { business } from "@/config/business";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { path: "", priority: 1 },
    { path: "/services", priority: 0.9 },
    { path: "/contact", priority: 0.9 },
    { path: "/about", priority: 0.7 },
    { path: "/testimonials", priority: 0.6 },
  ].map(({ path, priority }) => ({ url: `${business.siteUrl}${path}`, lastModified: now, changeFrequency: "monthly", priority }));
}

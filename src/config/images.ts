import type { SiteImage } from "@/types";

/**
 * Design inspiration imagery (not completed client projects).
 * Replace with real JQ Carpentry project photos when available.
 */
const img = (src: string, alt: string, width: number, height: number): SiteImage => ({
  src: `/images/${src}`,
  alt,
  width,
  height,
});

export const images = {
  heroDesktop: img("hero/kitchen-desktop.webp", "Remodeled kitchen with white quartz island, leather bar stools and black pendant lighting", 2400, 1200),
  heroMobile: img("hero/kitchen-mobile.webp", "Remodeled kitchen with wood island, quartz countertop and pendant lighting", 1080, 1600),
  carpenter: img("about/carpenter-workshop.webp", "Carpenter sanding a custom cabinet panel in a woodworking shop", 1400, 1100),
  craftsmanship: img("about/craftsmanship.webp", "Close-up of a carpenter fitting a dovetail joint on a wooden drawer", 1200, 1000),
  aboutBanner: img("banners/about-banner.webp", "Carpenter cutting wood with a circular saw during a kitchen remodel", 1920, 800),
  servicesBanner: img("banners/services-banner.webp", "Bright remodeled kitchen with island seating and range hood", 1920, 800),
  testimonialsBanner: img("banners/testimonials-banner.webp", "White shaker kitchen with wood island and pendant lights", 1920, 800),
  contactBanner: img("banners/contact-banner.webp", "Kitchen island with quartz countertop and leather bar stools", 1920, 800),
  ctaWorkshop: img("banners/cta-workshop.webp", "Wood shavings, chisels and a cabinet door frame on a workbench", 1920, 600),
};

export const gallery: (SiteImage & { caption: string })[] = [
  { ...img("gallery/project-01.webp", "Modern kitchen with white cabinets, navy island and pendant lights", 1200, 900), caption: "Modern remodeled kitchen" },
  { ...img("gallery/project-02.webp", "Kitchen with natural wood island, white shaker cabinetry and brass pendants", 1200, 900), caption: "Wood island and shaker cabinetry" },
  { ...img("gallery/project-03.webp", "Bathroom with wood vanity, round mirror and glass walk-in shower", 1200, 900), caption: "Contemporary bathroom" },
  { ...img("gallery/project-04.webp", "Bathroom with large-format stone tile shower and wood vanity", 1200, 900), caption: "Walk-in shower tile work" },
  { ...img("gallery/project-05.webp", "Custom navy built-in cabinetry with glass doors and a wood desk", 1200, 900), caption: "Custom built-in cabinetry" },
  { ...img("gallery/project-06.webp", "Tile installer setting large-format floor tile in a bathroom", 1200, 900), caption: "Floor tile installation" },
];

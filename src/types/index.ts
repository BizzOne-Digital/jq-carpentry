export type ServiceSlug =
  | "kitchen-remodeling"
  | "bathroom-remodeling"
  | "tile-installation"
  | "custom-cabinets";

export interface SiteImage {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export interface Service {
  slug: ServiceSlug;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  /** Proposed sub-services. Confirm with the client before launch. */
  items: string[];
  cta: string;
  image: SiteImage;
}

export interface Testimonial {
  id: string;
  name: string;
  /** Use only a rating the customer actually gave (1-5). Omit if unknown. */
  rating?: 1 | 2 | 3 | 4 | 5;
  service: string;
  quote: string;
  photo?: SiteImage;
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

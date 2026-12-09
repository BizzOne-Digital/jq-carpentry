import type { Service } from "@/types";

/** Sub-service lists are proposed content — confirm with the client before launch. */
export const services: Service[] = [
  {
    slug: "kitchen-remodeling",
    title: "Kitchen Remodeling",
    shortTitle: "Kitchens",
    summary: "Updated layouts, cabinetry, backsplashes and finishing work for a kitchen that fits how you live.",
    description:
      "Your kitchen works hard every day. We help you plan practical improvements, install cabinetry and backsplashes, and handle the finishing details so the space looks right and works better.",
    items: ["Kitchen cabinet installation", "Kitchen layout improvements", "Backsplash installation", "Remodeling and finishing work"],
    cta: "Request a Kitchen Quote",
    image: {
      src: "/images/services/kitchen-remodeling.webp",
      alt: "Remodeled kitchen with wood island, quartz countertop, white cabinets and range hood",
      width: 1200,
      height: 900,
    },
  },
  {
    slug: "bathroom-remodeling",
    title: "Bathroom Remodeling",
    shortTitle: "Bathrooms",
    summary: "Vanities, shower tile and finishing work that turn a dated bathroom into a clean, comfortable space.",
    description:
      "From vanity installation to full shower tile work, we remodel bathrooms with careful prep, clean lines and durable finishes built for daily use.",
    items: ["Bathroom remodeling", "Vanity installation", "Shower tile installation", "Bathroom finishing work"],
    cta: "Request a Bathroom Quote",
    image: {
      src: "/images/services/bathroom-remodeling.webp",
      alt: "Remodeled bathroom with white vanity, round mirror and glass walk-in shower",
      width: 1200,
      height: 900,
    },
  },
  {
    slug: "tile-installation",
    title: "Tile Installation",
    shortTitle: "Tile",
    summary: "Floor, wall, backsplash and shower tile set level, aligned and finished with clean grout lines.",
    description:
      "Good tile work starts with proper surface prep. We install floor, wall, backsplash and shower tile with attention to layout, alignment and clean grout lines.",
    items: ["Floor tile installation", "Wall tile installation", "Kitchen backsplashes", "Bathroom and shower tiles"],
    cta: "Request a Tile Installation Quote",
    image: {
      src: "/images/services/tile-installation.webp",
      alt: "Walk-in shower with herringbone stone tile and recessed niche",
      width: 1200,
      height: 900,
    },
  },
  {
    slug: "custom-cabinets",
    title: "Custom Cabinets",
    shortTitle: "Cabinets",
    summary: "Custom-built cabinets and storage designed around your space, then installed square and true.",
    description:
      "When standard sizes do not fit, custom cabinetry does. We build and install cabinets and storage tailored to your room, your layout and your style.",
    items: ["Custom-built cabinets", "Kitchen cabinetry", "Bathroom storage", "Cabinet installation"],
    cta: "Request a Cabinet Quote",
    image: {
      src: "/images/services/custom-cabinets.webp",
      alt: "Custom natural wood built-in cabinets with open display shelving",
      width: 1200,
      height: 900,
    },
  },
];

export const serviceOptions = [
  { value: "kitchen-remodeling", label: "Kitchen Remodeling" },
  { value: "bathroom-remodeling", label: "Bathroom Remodeling" },
  { value: "tile-installation", label: "Tile Installation" },
  { value: "custom-cabinets", label: "Custom Cabinets" },
  { value: "other", label: "Other Carpentry Services" },
] as const;

export const budgetOptions = ["Under $5,000", "$5,000 – $15,000", "$15,000 – $30,000", "$30,000 – $60,000", "$60,000+", "Not sure yet"] as const;
export const timelineOptions = ["As soon as possible", "Within 1 – 3 months", "Within 3 – 6 months", "6+ months", "Just planning"] as const;

export const faqs = [
  { q: "How do I get a quote?", a: "Fill out the quote request form, call us, or send a WhatsApp message with a short description of your project. We will follow up to discuss the details and next steps." },
  { q: "What types of projects do you take on?", a: "We focus on kitchen remodeling, bathroom remodeling, tile installation, and custom cabinet building and installation. If your project is a different type of carpentry work, ask us — we will tell you honestly whether it is a good fit." },
  { q: "Is the quote free?", a: "Yes. Requesting a quote is free and there is no obligation to move forward." },
  { q: "Can you work with materials or designs I have already chosen?", a: "Yes. Share photos, links or drawings when you reach out and we will review them as part of your quote." },
  { q: "How long does a project take?", a: "It depends on the scope, materials and availability. We will give you a realistic timeline once we understand your project." },
];

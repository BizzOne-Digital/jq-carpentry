import Link from "next/link";
import { ChevronRight, Phone, Mail, Globe, MapPin } from "lucide-react";
import { business, links } from "@/config/business";
import { services } from "@/config/services";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Contact", href: "/contact" },
];

export function Footer() {
  const year = new Date().getFullYear();
  const h = "font-display text-base font-bold text-white";
  const li = "flex items-center gap-2 text-[15px] text-white/70 transition-colors hover:text-gold-light";
  return (
    <footer className="bg-navy text-white/70">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr_1.3fr] lg:gap-12 lg:py-16">
        <div>
          <Link href="/" aria-label="JQ Carpentry LLC — Home">
            <Logo variant="light" className="h-14 w-auto" />
          </Link>
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed">
            Kitchen and bathroom remodeling, tile installation, and custom cabinet building and installation.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={links.tel} className="inline-flex items-center gap-2 rounded-md bg-gold px-4 py-2 text-sm font-semibold text-white hover:bg-gold-dark">
              <Phone className="size-4" aria-hidden /> Call
            </a>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-md border border-white/25 px-4 py-2 text-sm font-semibold text-white hover:border-[#25D366] hover:text-[#25D366]">
              <WhatsAppIcon className="size-4" /> WhatsApp
            </a>
          </div>
        </div>

        <nav aria-labelledby="f-quick">
          <h2 id="f-quick" className={h}>Quick Links</h2>
          <ul className="mt-5 space-y-3">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={li}><ChevronRight className="size-4 text-gold" aria-hidden />{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-labelledby="f-services">
          <h2 id="f-services" className={h}>Our Services</h2>
          <ul className="mt-5 space-y-3">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services#${s.slug}`} className={li}><ChevronRight className="size-4 text-gold" aria-hidden />{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={h}>Contact Us</h2>
          <ul className="mt-5 space-y-3.5 text-[15px]">
            <li><a href={links.tel} className={li}><Phone className="size-4 shrink-0 text-gold" aria-hidden />{business.phoneDisplay}</a></li>
            <li><a href={links.mailto} className={`${li} break-all`}><Mail className="size-4 shrink-0 text-gold" aria-hidden />{business.email}</a></li>
            <li className="flex items-center gap-2"><Globe className="size-4 shrink-0 text-gold" aria-hidden />{business.domain}</li>
            <li className="flex items-center gap-2"><MapPin className="size-4 shrink-0 text-gold" aria-hidden />{business.serviceArea}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-sm text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {business.name}. All Rights Reserved.</p>
          <p>Kitchen &amp; Bathroom Remodeling · Tile · Custom Cabinets</p>
        </div>
      </div>
    </footer>
  );
}

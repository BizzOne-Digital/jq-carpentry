import { MapPin, Phone, Mail } from "lucide-react";
import { business, links } from "@/config/business";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

export function TopBar() {
  return (
    <div className="hidden bg-navy-dark text-[13px] text-white/85 md:block">
      <div className="container-x flex h-10 items-center justify-between gap-6">
        <p className="flex items-center gap-2">
          <MapPin className="size-4 text-gold-light" aria-hidden />
          {business.serviceArea}
        </p>
        <div className="flex items-center gap-5">
          <a href={links.tel} className="flex items-center gap-2 transition-colors hover:text-gold-light">
            <Phone className="size-4 text-gold-light" aria-hidden />
            {business.phoneDisplay}
          </a>
          <span aria-hidden className="h-4 w-px bg-white/20" />
          <a href={links.mailto} className="hidden items-center gap-2 transition-colors hover:text-gold-light lg:flex">
            <Mail className="size-4 text-gold-light" aria-hidden />
            {business.email}
          </a>
          <a
            href={links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-[#25D366]/70 px-3 py-0.5 font-medium transition-colors hover:bg-[#25D366] hover:text-white"
          >
            <WhatsAppIcon className="size-3.5" /> WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}

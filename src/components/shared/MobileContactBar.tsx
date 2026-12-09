import Link from "next/link";
import { Phone, ClipboardList } from "lucide-react";
import { links } from "@/config/business";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Fixed bottom bar on small screens. Body gets matching bottom padding in layout. */
export function MobileContactBar() {
  const item = "flex flex-1 flex-col items-center justify-center gap-1 py-2.5 text-[12px] font-semibold";
  return (
    <nav
      aria-label="Quick contact"
      className="fixed inset-x-0 bottom-0 z-40 flex border-t border-white/10 bg-navy-dark pb-[env(safe-area-inset-bottom)] text-white md:hidden"
    >
      <a href={links.tel} className={item}>
        <Phone className="size-5 text-gold-light" aria-hidden /> Call Now
      </a>
      <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={`${item} border-x border-white/10`}>
        <WhatsAppIcon className="size-5 text-[#25D366]" /> WhatsApp
      </a>
      <Link href={links.quote} className={`${item} bg-gold`}>
        <ClipboardList className="size-5" aria-hidden /> Get a Quote
      </Link>
    </nav>
  );
}

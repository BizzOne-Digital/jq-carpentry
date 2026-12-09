import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { business, links } from "@/config/business";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { Stagger, RevealItem } from "@/components/shared/AnimatedSection";

const cards = [
  { Icon: Phone, label: "Call Us", value: business.phoneDisplay, href: links.tel, note: "Speak with us directly" },
  { Icon: WhatsAppIcon, label: "WhatsApp", value: "Chat with us", href: links.whatsapp, note: "Send photos of your space" },
  { Icon: Mail, label: "Email", value: business.email, href: links.mailto, note: "We reply as soon as we can" },
  { Icon: MapPin, label: "Service Area", value: business.serviceArea, href: undefined, note: "Ask us about your location" },
];

export function ContactInformation() {
  return (
    <Stagger as="ul" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
      {cards.map(({ Icon, label, value, href, note }) => {
        const inner = (
          <>
            <span className="grid size-12 shrink-0 place-items-center rounded-lg bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
              <Icon className="size-6" aria-hidden />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-xs font-semibold uppercase tracking-[2px] text-gold-dark">{label}</span>
              <span className="mt-1 block break-words font-display font-bold text-heading">{value}</span>
              <span className="block text-sm">{note}</span>
            </span>
            {href && <ArrowUpRight className="size-5 shrink-0 text-body/50 transition-colors group-hover:text-gold" aria-hidden />}
          </>
        );
        const cls = "group flex items-start gap-4 rounded-lg border border-line bg-white p-5 transition-all duration-300";
        return (
          <RevealItem as="li" key={label}>
            {href ? (
              <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`${cls} hover:border-gold/60 hover:shadow-lg hover:shadow-navy/5`}>
                {inner}
              </a>
            ) : (
              <div className={cls}>{inner}</div>
            )}
          </RevealItem>
        );
      })}
    </Stagger>
  );
}

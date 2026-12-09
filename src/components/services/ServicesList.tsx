import Link from "next/link";
import { services } from "@/config/services";
import { ServiceSection } from "./ServiceSection";
import { serviceIcons } from "@/components/home/ServiceCards";

export function ServicesList() {
  return (
    <>
      <nav aria-label="Jump to a service" className="sticky top-[72px] z-30 border-b border-line bg-white/95 backdrop-blur lg:top-[84px]">
        <ul className="container-x flex gap-2 overflow-x-auto py-3 [scrollbar-width:none]">
          {services.map((s) => {
            const Icon = serviceIcons[s.slug];
            return (
              <li key={s.slug} className="shrink-0">
                <Link href={`#${s.slug}`} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm font-semibold text-heading transition-colors hover:border-gold hover:text-gold-dark">
                  <Icon className="size-4 text-gold" aria-hidden /> {s.title}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      {services.map((s, i) => (
        <ServiceSection key={s.slug} service={s} index={i} />
      ))}
    </>
  );
}

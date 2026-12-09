import Image from "next/image";
import { CheckCircle2, ArrowRight } from "lucide-react";
import type { Service } from "@/types";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/shared/AnimatedSection";
import { serviceIcons } from "@/components/home/ServiceCards";

export function ServiceSection({ service, index }: { service: Service; index: number }) {
  const reverse = index % 2 === 1;
  const Icon = serviceIcons[service.slug];
  return (
    <section id={service.slug} aria-labelledby={`${service.slug}-title`} className={`section-y scroll-mt-24 ${reverse ? "bg-ivory" : "bg-white"}`}>
      <div className="container-x grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal className={reverse ? "lg:order-2" : ""}>
          <div className="relative aspect-[4/3] overflow-hidden rounded-lg shadow-xl shadow-navy/10">
            <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
            <span className="absolute left-5 top-5 grid size-14 place-items-center rounded-lg bg-navy/90 text-gold-light backdrop-blur">
              <Icon className="size-7" strokeWidth={1.4} aria-hidden />
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="eyebrow">Service 0{index + 1}</p>
          <h2 id={`${service.slug}-title`} className="mt-3 text-[28px] font-extrabold md:text-4xl">{service.title}</h2>
          <p className="mt-4 text-lg leading-relaxed">{service.description}</p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.items.map((item) => (
              <li key={item} className="flex items-start gap-2.5 font-medium text-heading">
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-gold" aria-hidden /> {item}
              </li>
            ))}
          </ul>
          <ButtonLink href={`/contact?service=${service.slug}#quote`} className="mt-8">
            {service.cta} <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

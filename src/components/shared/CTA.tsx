import Image from "next/image";
import { ClipboardList, Phone, ArrowRight } from "lucide-react";
import { images } from "@/config/images";
import { business, links } from "@/config/business";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "./AnimatedSection";

type Props = { title?: string; description?: string };

export function CTA({
  title = "Ready to Start Your Remodeling Project?",
  description = "Request a personalized quote for your kitchen, bathroom, tile, or custom cabinet project.",
}: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-dark" aria-labelledby="cta-title">
      <Image src={images.ctaWorkshop.src} alt="" fill sizes="100vw" quality={70} className="-z-10 scale-105 object-cover blur-[3px]" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-navy-dark/85" />
      <Reveal className="container-x flex flex-col items-start gap-8 py-14 md:py-16 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-start gap-5">
          <span className="hidden size-14 shrink-0 place-items-center rounded-lg border border-gold/50 text-gold-light sm:grid">
            <ClipboardList className="size-7" strokeWidth={1.5} aria-hidden />
          </span>
          <div>
            <h2 id="cta-title" className="text-2xl font-extrabold text-white md:text-[32px] md:leading-tight">{title}</h2>
            <p className="mt-2 max-w-xl text-white/75">{description}</p>
          </div>
        </div>
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
          <ButtonLink href={links.quote}>
            Request a Quote <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
          <ButtonLink href={links.tel} variant="outline-light" aria-label={`Call us today at ${business.phoneDisplay}`}>
            <Phone className="size-4" aria-hidden /> Call Us Today
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}

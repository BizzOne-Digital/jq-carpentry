import { getImageProps } from "next/image";
import Link from "next/link";
import { Phone, ArrowRight } from "lucide-react";
import { images } from "@/config/images";
import { business, links } from "@/config/business";
import { ButtonLink } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

const d = (ms: number) => ({ animationDelay: `${ms}ms` });

export function Hero() {
  const common = { alt: images.heroDesktop.alt, sizes: "100vw", quality: 75 };
  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: images.heroDesktop.src, width: 2400, height: 1200 });
  const {
    props: { srcSet: mobile, ...rest },
  } = getImageProps({ ...common, src: images.heroMobile.src, width: 1080, height: 1600, priority: true });

  return (
    <section className="relative isolate overflow-hidden bg-navy-dark" aria-labelledby="hero-title">
      <picture>
        <source media="(min-width: 768px)" srcSet={desktop} />
        <source media="(max-width: 767px)" srcSet={mobile} />
        {/* eslint-disable-next-line jsx-a11y/alt-text -- alt is in rest */}
        <img {...rest} className="absolute inset-0 -z-10 size-full object-cover object-[70%_center] lg:animate-slow-zoom" />
      </picture>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-navy-dark/95 via-navy-dark/70 to-navy-dark/40 md:bg-gradient-to-r md:from-navy-dark/95 md:via-navy-dark/70 md:to-transparent" />

      <div className="container-x flex min-h-[620px] flex-col justify-end pb-14 pt-24 md:min-h-[580px] md:justify-center md:py-20 lg:min-h-[680px]">
        <div className="max-w-2xl">
          <p className="eyebrow animate-fade-up flex items-center gap-3 !text-gold-light" style={d(0)}>
            <span aria-hidden className="h-px w-10 bg-gold-light" /> Kitchen &amp; Bathroom Remodeling
            <span aria-hidden className="hidden h-px w-10 bg-gold-light sm:block" />
          </p>
          <h1 id="hero-title" className="mt-5 text-[34px] font-extrabold leading-[1.08] text-white md:text-[46px] lg:text-[62px]">
            <span className="animate-fade-up block" style={d(120)}>Remodel. Build. Install.</span>
            <span className="animate-fade-up block text-gold-light" style={d(240)}>Custom Carpentry Solutions.</span>
          </h1>
          <p className="animate-fade-up mt-5 max-w-xl text-base leading-relaxed text-white/85 md:text-lg" style={d(380)}>
            Kitchen &amp; bathroom remodeling, professional installation, tile work, and custom-built cabinets — crafted for your home.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={links.tel} className="animate-fade-up" style={d(500)} aria-label={`Call now: ${business.phoneDisplay}`}>
              <Phone className="size-4" aria-hidden /> Call Now: {business.phoneDisplay}
            </ButtonLink>
            <ButtonLink href={links.whatsapp} variant="outline-light" className="animate-fade-up" style={d(600)}>
              <WhatsAppIcon className="size-5" /> Chat on WhatsApp
            </ButtonLink>
          </div>
          <Link
            href={links.quote}
            className="animate-fade-up mt-6 inline-flex items-center gap-2 text-[15px] font-semibold text-white/90 underline-offset-4 hover:text-gold-light hover:underline"
            style={d(700)}
          >
            Or request a free, no-obligation quote <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { images } from "@/config/images";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/AnimatedSection";

export function CompanyIntroduction() {
  return (
    <section className="section-y" aria-labelledby="intro-title">
      <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative">
          <div className="relative aspect-[14/11] overflow-hidden rounded-lg">
            <Image src={images.carpenter.src} alt={images.carpenter.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute -bottom-6 right-6 hidden w-44 overflow-hidden rounded-lg border-4 border-white shadow-xl sm:block">
            <div className="relative aspect-[6/5]">
              <Image src={images.craftsmanship.src} alt={images.craftsmanship.alt} fill sizes="176px" className="object-cover" />
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <SectionHeading eyebrow="Who We Are" title={<span id="intro-title">Remodeling and Carpentry Built Around Your Home</span>} />
          <div className="mt-5 space-y-4 leading-relaxed">
            <p>
              JQ Carpentry LLC is a carpentry, remodeling and installation business focused on four things we do well: kitchen remodeling, bathroom remodeling, tile installation, and custom cabinet building and installation.
            </p>
            <p>
              We work directly with homeowners to understand what they want from their space, then plan and build it with care — from cabinetry that fits the room exactly to tile laid straight and finished cleanly.
            </p>
            <p>
              Every project gets clear communication, respect for your home, and the attention to detail that good carpentry demands.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

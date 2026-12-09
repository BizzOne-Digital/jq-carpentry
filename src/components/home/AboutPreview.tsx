import Image from "next/image";
import { ArrowRight, ShieldCheck, Users, Wrench } from "lucide-react";
import { images } from "@/config/images";
import { ButtonLink } from "@/components/ui/Button";
import { Reveal, Stagger, RevealItem } from "@/components/shared/AnimatedSection";

const benefits = [
  { Icon: ShieldCheck, title: "Quality Craftsmanship", text: "Attention to detail in every project." },
  { Icon: Users, title: "Reliable & Professional", text: "Clear communication and respectful service." },
  { Icon: Wrench, title: "Custom Solutions", text: "Remodeling and cabinetry tailored to your needs." },
];

export function AboutPreview() {
  return (
    <section className="section-y" aria-labelledby="about-preview-title">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1.1fr_1.15fr_1fr] lg:gap-12">
        <Reveal className="relative">
          <div className="relative aspect-[14/11] overflow-hidden rounded-lg">
            <Image src={images.carpenter.src} alt={images.carpenter.alt} fill sizes="(min-width:1024px) 34vw, 100vw" className="object-cover" />
          </div>
          <span aria-hidden className="absolute -bottom-3 -left-3 -z-10 h-2/3 w-2/3 rounded-lg border-2 border-gold/40" />
        </Reveal>

        <Reveal delay={0.1}>
          <p className="eyebrow flex items-center gap-3"><span aria-hidden className="h-px w-8 bg-gold" />About Us</p>
          <h2 id="about-preview-title" className="mt-3 text-[28px] font-extrabold md:text-4xl">JQ Carpentry LLC</h2>
          <p className="mt-4 leading-relaxed">
            We specialize in kitchen and bathroom remodeling, professional installation, tile work, and custom-built cabinets. With attention to detail and a focus on quality craftsmanship, we help transform your ideas into beautiful, functional living spaces.
          </p>
          <ButtonLink href="/about" variant="outline-gold" className="mt-7 !min-h-11">
            Learn More <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden />
          </ButtonLink>
        </Reveal>

        <Stagger as="ul" className="space-y-7 border-line lg:border-l lg:pl-10">
          {benefits.map(({ Icon, title, text }) => (
            <RevealItem as="li" key={title} className="group flex gap-4">
              <Icon className="mt-0.5 size-9 shrink-0 text-gold transition-transform duration-300 group-hover:-translate-y-0.5" strokeWidth={1.4} aria-hidden />
              <div>
                <h3 className="text-lg font-bold">{title}</h3>
                <p className="mt-1 text-[15px]">{text}</p>
              </div>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

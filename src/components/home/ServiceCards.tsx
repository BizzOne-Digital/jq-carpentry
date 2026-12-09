import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChefHat, Bath, Grid3x3, Archive } from "lucide-react";
import type { ServiceSlug } from "@/types";
import { services } from "@/config/services";
import { Stagger, RevealItem } from "@/components/shared/AnimatedSection";

export const serviceIcons: Record<ServiceSlug, typeof ChefHat> = {
  "kitchen-remodeling": ChefHat,
  "bathroom-remodeling": Bath,
  "tile-installation": Grid3x3,
  "custom-cabinets": Archive,
};

export function ServiceCards({ className = "" }: { className?: string }) {
  return (
    <Stagger as="ul" className={`grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5 ${className}`}>
      {services.map((s) => {
        const Icon = serviceIcons[s.slug];
        return (
          <RevealItem as="li" key={s.slug}>
            <Link
              href={`/services#${s.slug}`}
              className="group relative block aspect-[4/3] overflow-hidden rounded-lg bg-navy shadow-md shadow-navy/10 sm:aspect-[5/4] lg:aspect-[4/3.1]"
            >
              <Image
                src={s.image.src}
                alt={s.image.alt}
                fill
                sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
              />
              <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-dark/95 via-navy-dark/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-center gap-3 p-4 lg:p-5">
                <Icon className="size-8 shrink-0 text-white transition-colors duration-300 group-hover:text-gold-light" strokeWidth={1.4} aria-hidden />
                <h3 className="flex-1 text-lg font-bold text-white">{s.title}</h3>
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-gold text-white transition-transform duration-300 group-hover:translate-x-1">
                  <ArrowRight className="size-4" aria-hidden />
                </span>
              </div>
            </Link>
          </RevealItem>
        );
      })}
    </Stagger>
  );
}

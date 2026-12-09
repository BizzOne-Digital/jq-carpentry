"use client";

import Image from "next/image";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Expand } from "lucide-react";
import { gallery } from "@/config/images";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/AnimatedSection";

const ImageLightbox = dynamic(() => import("@/components/shared/ImageLightbox").then((m) => m.ImageLightbox), { ssr: false });

const layout = ["lg:col-span-2 lg:row-span-2", "", "", "", "lg:col-span-2", ""];

export function ProjectGallery() {
  const [index, setIndex] = useState<number | null>(null);
  return (
    <section className="section-y" aria-labelledby="gallery-title">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <SectionHeading eyebrow="Project Inspiration" title={<span id="gallery-title">Ideas for Your Next Remodel</span>} intro="A look at the kinds of kitchens, bathrooms, tile and cabinetry we build." />
          <p className="max-w-xs text-sm italic text-body/80 md:text-right">Design inspiration photography. Completed JQ Carpentry project photos coming soon.</p>
        </div>
        <Reveal as="div" className="mt-10">
          <ul className="grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-2 lg:auto-rows-[230px] lg:grid-cols-4">
            {gallery.map((img, i) => (
              <li key={img.src} className={layout[i]}>
                <button
                  type="button"
                  onClick={() => setIndex(i)}
                  aria-label={`View larger: ${img.caption}`}
                  className="group relative block size-full overflow-hidden rounded-lg bg-ivory"
                >
                  <Image src={img.src} alt={img.alt} fill sizes={i === 0 ? "(min-width:1024px) 50vw, 100vw" : "(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"} className="object-cover transition-transform duration-700 ease-premium group-hover:scale-105" />
                  <span aria-hidden className="absolute inset-0 bg-gradient-to-t from-navy-dark/80 via-transparent to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
                  <span className="absolute bottom-0 left-0 right-0 flex items-center justify-between p-4 text-left font-display text-[15px] font-bold text-white">
                    {img.caption}
                    <Expand className="size-4 opacity-0 transition-opacity group-hover:opacity-100" aria-hidden />
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
      {index !== null && <ImageLightbox images={gallery} index={index} onIndex={setIndex} onClose={() => setIndex(null)} />}
    </section>
  );
}

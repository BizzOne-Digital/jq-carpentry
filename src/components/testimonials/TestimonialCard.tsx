import Image from "next/image";
import { Quote } from "lucide-react";
import type { Testimonial } from "@/types";
import { Stars } from "./Stars";

export function TestimonialCard({ t }: { t: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-lg border border-line bg-white p-7 shadow-sm">
      <Quote className="size-9 fill-gold/20 text-gold" aria-hidden />
      {t.photo && (
        <div className="relative mt-4 aspect-[4/3] overflow-hidden rounded-md">
          <Image src={t.photo.src} alt={t.photo.alt} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover" />
        </div>
      )}
      <blockquote className="mt-4 flex-1 leading-relaxed text-heading/90">&ldquo;{t.quote}&rdquo;</blockquote>
      <figcaption className="mt-6 flex items-end justify-between gap-3 border-t border-line pt-5">
        <div>
          <p className="font-display font-bold text-heading">{t.name}</p>
          <p className="text-sm text-gold-dark">{t.service}</p>
        </div>
        {t.rating && <Stars rating={t.rating} />}
      </figcaption>
    </figure>
  );
}

"use client";

import { useState } from "react";
import { m, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { Testimonial } from "@/types";
import { Stars } from "./Stars";

export function TestimonialCarousel({ items }: { items: Testimonial[] }) {
  const [i, setI] = useState(0);
  const n = items.length;
  const t = items[i];
  const go = (d: number) => setI((v) => (v + d + n) % n);
  const ctrl = "grid size-12 place-items-center rounded-full border border-gold text-gold-dark transition-colors hover:bg-gold hover:text-white disabled:opacity-40";

  return (
    <div aria-roledescription="carousel" aria-label="Customer testimonials">
      <div className="relative flex min-h-[180px] items-stretch gap-6 rounded-lg bg-ivory p-7 md:p-9">
        <span aria-hidden className="hidden font-display text-[88px] leading-[0.7] text-gold md:block">&ldquo;</span>
        <AnimatePresence mode="wait">
          <m.figure
            key={t.id}
            aria-live="polite"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -16 }}
            transition={{ duration: 0.3 }}
            className="flex flex-1 flex-col gap-5 md:flex-row md:items-center"
          >
            <blockquote className="flex-1 text-lg leading-relaxed text-heading/90">&ldquo;{t.quote}&rdquo;</blockquote>
            <figcaption className="shrink-0 border-line md:w-48 md:border-l md:pl-7">
              <p className="font-display font-bold text-heading">– {t.name}</p>
              <p className="text-sm text-gold-dark">{t.service}</p>
              {t.rating && <div className="mt-2"><Stars rating={t.rating} /></div>}
            </figcaption>
          </m.figure>
        </AnimatePresence>
      </div>
      {n > 1 && (
        <div className="mt-6 flex items-center justify-between">
          <div className="flex gap-2">
            {items.map((x, k) => (
              <button
                key={x.id}
                type="button"
                onClick={() => setI(k)}
                aria-label={`Show testimonial ${k + 1} of ${n}`}
                aria-current={k === i}
                className={`h-2.5 rounded-full transition-all ${k === i ? "w-8 bg-gold" : "w-2.5 bg-line hover:bg-gold/50"}`}
              />
            ))}
          </div>
          <div className="flex gap-3">
            <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className={ctrl}><ChevronLeft className="size-5" aria-hidden /></button>
            <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className={`${ctrl} bg-gold text-white`}><ChevronRight className="size-5" aria-hidden /></button>
          </div>
        </div>
      )}
    </div>
  );
}

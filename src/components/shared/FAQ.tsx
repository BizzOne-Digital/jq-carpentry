"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { faqs } from "@/config/services";
import { SectionHeading } from "./SectionHeading";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section className="section-y bg-ivory" aria-labelledby="faq-title">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
        <SectionHeading eyebrow="FAQ" title={<span id="faq-title">Common Questions</span>} intro="Quick answers about quotes and how we work. Have a different question? Just ask." />
        <div className="divide-y divide-line rounded-lg border border-line bg-white">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const btn = `${base}-b${i}`;
            const panel = `${base}-p${i}`;
            return (
              <div key={f.q}>
                <h3>
                  <button
                    id={btn}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left font-display text-base font-bold text-heading transition-colors hover:text-gold-dark md:px-7"
                  >
                    {f.q}
                    <Plus className={`size-5 shrink-0 text-gold transition-transform duration-300 ${isOpen ? "rotate-45" : ""}`} aria-hidden />
                  </button>
                </h3>
                <div
                  id={panel}
                  role="region"
                  aria-labelledby={btn}
                  className={`grid transition-[grid-template-rows] duration-300 ease-premium ${isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                >
                  <div className="overflow-hidden" inert={!isOpen}>
                    <p className="px-5 pb-5 leading-relaxed md:px-7">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

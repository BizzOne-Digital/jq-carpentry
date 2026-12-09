"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { m } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { SiteImage } from "@/types";

type Props = { images: (SiteImage & { caption: string })[]; index: number; onIndex: (i: number) => void; onClose: () => void };

export function ImageLightbox({ images, index, onIndex, onClose }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const n = images.length;
  const prev = () => onIndex((index - 1 + n) % n);
  const next = () => onIndex((index + 1) % n);
  const img = images[index];

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = document.activeElement as HTMLElement | null;
    ref.current?.querySelector<HTMLButtonElement>("[data-close]")?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      opener?.focus();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onIndex((index - 1 + n) % n);
      else if (e.key === "ArrowRight") onIndex((index + 1) % n);
      else if (e.key === "Tab" && ref.current) {
        const els = ref.current.querySelectorAll<HTMLElement>("button");
        const first = els[0], last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, n, onClose, onIndex]);

  const ctrl = "grid size-12 place-items-center rounded-full bg-white/10 text-white backdrop-blur transition-colors hover:bg-gold";
  return (
    <m.div
      ref={ref}
      role="dialog"
      aria-modal="true"
      aria-label={`Image ${index + 1} of ${n}: ${img.caption}`}
      className="fixed inset-0 z-[70] flex flex-col bg-navy-dark/95 p-4 md:p-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25 }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="flex items-center justify-between text-white">
        <p className="font-display font-bold">{img.caption} <span className="ml-2 font-sans text-sm font-normal text-white/60">{index + 1} / {n}</span></p>
        <button type="button" data-close onClick={onClose} aria-label="Close gallery" className={ctrl}>
          <X className="size-6" aria-hidden />
        </button>
      </div>
      <div className="relative flex flex-1 items-center justify-center gap-3 py-4" onClick={(e) => e.target === e.currentTarget && onClose()}>
        <button type="button" onClick={prev} aria-label="Previous image" className={`${ctrl} absolute left-0 z-10 md:static`}>
          <ChevronLeft className="size-6" aria-hidden />
        </button>
        <m.div key={img.src} className="relative h-full max-h-[78vh] w-full max-w-6xl" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
          <Image src={img.src} alt={img.alt} fill sizes="100vw" className="object-contain" />
        </m.div>
        <button type="button" onClick={next} aria-label="Next image" className={`${ctrl} absolute right-0 z-10 md:static`}>
          <ChevronRight className="size-6" aria-hidden />
        </button>
      </div>
      <p className="text-center text-xs text-white/50">Design inspiration photography</p>
    </m.div>
  );
}

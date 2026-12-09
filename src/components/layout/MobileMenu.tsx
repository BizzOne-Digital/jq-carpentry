"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { m, AnimatePresence } from "motion/react";
import { X, Phone, FileText } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { business, links } from "@/config/business";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { buttonClass } from "@/components/ui/Button";

type Props = { onClose: () => void; pathname: string };

export function MobileMenu({ onClose, pathname }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const prevFocus = document.activeElement as HTMLElement | null;
    panelRef.current?.querySelector<HTMLElement>("button, a")?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const els = panelRef.current.querySelectorAll<HTMLElement>("a, button");
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
      prevFocus?.focus();
    };
  }, [onClose]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] lg:hidden">
        <m.div
          className="absolute inset-0 bg-navy-dark/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          aria-hidden
        />
        <m.div
          ref={panelRef}
          id="mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="absolute inset-y-0 right-0 flex w-[88%] max-w-sm flex-col overflow-y-auto bg-white pb-[env(safe-area-inset-bottom)] shadow-2xl"
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="flex h-[72px] items-center justify-between border-b border-line px-5">
            <Link href="/" onClick={onClose} aria-label="JQ Carpentry LLC — Home">
              <Logo className="h-10 w-auto" />
            </Link>
            <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-11 place-items-center rounded-md border border-line text-navy">
              <X className="size-6" aria-hidden />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex-1 px-5 py-4">
            <ul className="divide-y divide-line">
              {mainNav.map((item) => (
                <li key={item.href} className="py-1">
                  <Link
                    href={item.href}
                    onClick={onClose}
                    aria-current={active(item.href) ? "page" : undefined}
                    className={`block py-3 font-display text-lg font-bold ${active(item.href) ? "text-gold-dark" : "text-heading"}`}
                  >
                    {item.label}
                  </Link>
                  {item.children && (
                    <ul className="mb-2 ml-1 border-l-2 border-gold/40 pl-4">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link href={c.href} onClick={onClose} className="block py-2 text-[15px] font-medium text-body hover:text-gold-dark">
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="space-y-3 border-t border-line bg-ivory p-5">
            <Link href={links.quote} onClick={onClose} className={buttonClass("gold", "w-full")}>
              <FileText className="size-4" aria-hidden /> Request a Quote
            </Link>
            <a href={links.tel} className={buttonClass("navy", "w-full")}>
              <Phone className="size-4" aria-hidden /> {business.phoneDisplay}
            </a>
            <a href={links.whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClass("outline-gold", "w-full")}>
              <WhatsAppIcon className="size-4" /> Chat on WhatsApp
            </a>
          </div>
        </m.div>
      </div>
    </AnimatePresence>
  );
}

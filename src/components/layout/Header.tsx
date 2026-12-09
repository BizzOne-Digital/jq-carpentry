"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, FileText, Menu } from "lucide-react";
import { mainNav } from "@/config/navigation";
import { links } from "@/config/business";
import { Logo } from "@/components/ui/Logo";
import { buttonClass } from "@/components/ui/Button";

const MobileMenu = dynamic(() => import("./MobileMenu").then((m) => m.MobileMenu), { ssr: false });

export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdown, setDropdown] = useState(false);
  const dropRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!dropdown) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDropdown(false);
        dropRef.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!dropRef.current?.contains(e.target as Node)) setDropdown(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [dropdown]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkCls = (active: boolean) =>
    `relative py-2 text-[15px] font-semibold transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:rounded after:bg-gold after:transition-transform after:duration-300 ${
      active ? "text-gold-dark after:scale-x-100" : "text-heading hover:text-gold-dark after:scale-x-0 hover:after:scale-x-100"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur transition-shadow duration-300 ${
        scrolled ? "border-transparent shadow-[0_6px_24px_-12px_rgba(16,30,44,.35)]" : "border-line"
      }`}
    >
      <div className="container-x flex h-[72px] items-center justify-between gap-6 lg:h-[84px]">
        <Link href="/" aria-label="JQ Carpentry LLC — Home" className="shrink-0">
          <Logo className="h-11 w-auto lg:h-[52px]" />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-9">
            {mainNav.map((item) =>
              item.children ? (
                <li
                  key={item.href}
                  ref={dropRef}
                  className="relative"
                  onMouseEnter={() => setDropdown(true)}
                  onMouseLeave={() => setDropdown(false)}
                >
                  <div className="flex items-center gap-1">
                    <Link href={item.href} className={linkCls(isActive(item.href))} aria-current={isActive(item.href) ? "page" : undefined}>
                      {item.label}
                    </Link>
                    <button
                      type="button"
                      aria-expanded={dropdown}
                      aria-controls="services-menu"
                      aria-label="Show services"
                      onClick={() => setDropdown((v) => !v)}
                      className="rounded p-1 text-heading hover:text-gold-dark"
                    >
                      <ChevronDown className={`size-4 transition-transform duration-300 ${dropdown ? "rotate-180" : ""}`} aria-hidden />
                    </button>
                  </div>
                  <div
                    className={`absolute left-1/2 top-full w-64 -translate-x-1/2 pt-3 transition-all duration-200 ${
                      dropdown ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
                    }`}
                  >
                    <ul id="services-menu" className="overflow-hidden rounded-lg border border-line bg-white py-2 shadow-xl shadow-navy/10">
                      {item.children.map((c) => (
                        <li key={c.href}>
                          <Link
                            href={c.href}
                            onClick={() => setDropdown(false)}
                            className="flex items-center gap-3 px-5 py-2.5 text-[15px] font-medium text-heading transition-colors hover:bg-ivory hover:text-gold-dark focus-visible:bg-ivory"
                          >
                            <span aria-hidden className="size-1.5 rounded-full bg-gold" />
                            {c.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </li>
              ) : (
                <li key={item.href}>
                  <Link href={item.href} className={linkCls(isActive(item.href))} aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <Link href={links.quote} className={buttonClass("gold", "hidden !min-h-11 !px-5 sm:inline-flex")}>
            <FileText className="size-4" aria-hidden /> Request a Quote
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="grid size-11 place-items-center rounded-md border border-line text-navy lg:hidden"
          >
            <Menu className="size-6" aria-hidden />
          </button>
        </div>
      </div>
      {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} pathname={pathname} />}
    </header>
  );
}

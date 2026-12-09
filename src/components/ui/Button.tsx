import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "outline-light" | "outline-gold" | "navy";
const styles: Record<Variant, string> = {
  gold: "bg-gold text-white hover:bg-gold-dark shadow-[0_6px_18px_-6px_rgba(181,138,60,.6)]",
  "outline-light": "border border-white/70 text-white hover:bg-white hover:text-navy",
  "outline-gold": "border border-gold text-gold-dark hover:bg-gold hover:text-white",
  navy: "bg-navy text-white hover:bg-navy-dark",
};

export const buttonClass = (variant: Variant = "gold", extra = "") =>
  `group inline-flex min-h-12 items-center justify-center gap-2.5 rounded-md px-6 py-3 font-display text-[15px] font-bold transition-all duration-300 ease-premium hover:-translate-y-0.5 active:translate-y-0 ${styles[variant]} ${extra}`;

type Props = { variant?: Variant; className?: string; children: ReactNode; href: string } & Omit<ComponentProps<"a">, "href">;

/** Internal links use next/link; tel:, mailto: and external links use <a>. */
export function ButtonLink({ variant = "gold", className = "", href, children, ...rest }: Props) {
  const cls = buttonClass(variant, className);
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  const external = href.startsWith("http");
  return (
    <a href={href} className={cls} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
      {children}
    </a>
  );
}

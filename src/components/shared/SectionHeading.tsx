import type { ReactNode } from "react";

type Props = {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  as?: "h1" | "h2";
};

export function SectionHeading({ eyebrow, title, intro, align = "left", tone = "dark", as: H = "h2" }: Props) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow flex items-center gap-3 ${center ? "justify-center" : ""}`}>
        <span aria-hidden className="h-px w-8 bg-gold" />
        {eyebrow}
        {center && <span aria-hidden className="h-px w-8 bg-gold" />}
      </p>
      <H className={`mt-3 text-[28px] font-extrabold leading-tight md:text-4xl lg:text-[42px] ${tone === "light" ? "text-white" : ""}`}>{title}</H>
      {intro && <p className={`mt-4 text-base leading-relaxed md:text-lg ${tone === "light" ? "text-white/75" : ""}`}>{intro}</p>}
    </div>
  );
}

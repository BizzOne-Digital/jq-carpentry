import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { SiteImage } from "@/types";

type Props = { title: string; description?: string; image: SiteImage; crumb: string; eyebrow?: string };

export function InnerHero({ title, description, image, crumb, eyebrow }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-navy-dark">
      <Image src={image.src} alt="" fill priority sizes="100vw" quality={70} className="-z-10 object-cover" />
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-dark/95 via-navy-dark/80 to-navy-dark/40" />
      <div className="container-x flex min-h-[320px] flex-col justify-center py-16 md:min-h-[400px]">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-white/70">
            <li>
              <Link href="/" className="transition-colors hover:text-gold-light">Home</Link>
            </li>
            <li aria-hidden><ChevronRight className="size-4" /></li>
            <li aria-current="page" className="font-medium text-gold-light">{crumb}</li>
          </ol>
        </nav>
        {eyebrow && <p className="eyebrow mt-6 !text-gold-light">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-[32px] font-extrabold leading-[1.1] text-white md:text-5xl lg:text-[56px]">{title}</h1>
        {description && <p className="mt-4 max-w-xl text-base text-white/80 md:text-lg">{description}</p>}
        <span aria-hidden className="mt-6 block h-1 w-16 rounded bg-gold" />
      </div>
    </section>
  );
}

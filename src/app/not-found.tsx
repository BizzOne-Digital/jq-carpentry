import { Home, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { links } from "@/config/business";

export default function NotFound() {
  return (
    <section className="section-y bg-ivory">
      <div className="container-x max-w-2xl text-center">
        <p className="eyebrow">Error 404</p>
        <h1 className="mt-3 text-4xl font-extrabold md:text-5xl">Page Not Found</h1>
        <p className="mt-4 text-lg">The page you are looking for has moved or does not exist.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/"><Home className="size-4" aria-hidden /> Back to Home</ButtonLink>
          <ButtonLink href={links.tel} variant="outline-gold"><Phone className="size-4" aria-hidden /> Call Us</ButtonLink>
        </div>
      </div>
    </section>
  );
}

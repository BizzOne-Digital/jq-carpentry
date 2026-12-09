import { MessageSquareQuote, ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { links } from "@/config/business";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";

/** Shown until genuine, client-approved reviews are added to config/testimonials.ts. */
export function TestimonialsEmpty({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex flex-col items-center rounded-lg border border-dashed border-gold/50 bg-white text-center ${compact ? "p-8" : "p-10 md:p-14"}`}>
      <span className="grid size-16 place-items-center rounded-full bg-gold/10 text-gold">
        <MessageSquareQuote className="size-8" strokeWidth={1.5} aria-hidden />
      </span>
      <h3 className="mt-5 text-xl font-bold md:text-2xl">Customer Stories Coming Soon</h3>
      <p className="mt-3 max-w-lg leading-relaxed">
        We are collecting feedback from recent customers. Worked with JQ Carpentry? We would love to hear about your experience.
      </p>
      <div className="mt-7 flex flex-col gap-3 sm:flex-row">
        <ButtonLink href={links.whatsapp} variant="outline-gold" className="!min-h-11">
          <WhatsAppIcon className="size-4" /> Share Your Experience
        </ButtonLink>
        <ButtonLink href={links.quote} className="!min-h-11">
          Start Your Project <ArrowRight className="size-4" aria-hidden />
        </ButtonLink>
      </div>
    </div>
  );
}

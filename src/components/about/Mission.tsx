import { Target } from "lucide-react";
import { Reveal } from "@/components/shared/AnimatedSection";

export function Mission() {
  return (
    <section className="bg-navy py-16 md:py-20" aria-labelledby="mission-title">
      <Reveal className="container-x flex max-w-4xl flex-col items-center text-center">
        <span className="grid size-16 place-items-center rounded-full border border-gold/50 text-gold-light">
          <Target className="size-8" strokeWidth={1.4} aria-hidden />
        </span>
        <p className="eyebrow mt-6 !text-gold-light">Our Mission</p>
        <h2 id="mission-title" className="mt-4 text-2xl font-bold leading-snug text-white md:text-[32px] md:leading-snug">
          To help homeowners create beautiful, functional spaces through thoughtful remodeling, personalized carpentry solutions, and attention to detail.
        </h2>
      </Reveal>
    </section>
  );
}

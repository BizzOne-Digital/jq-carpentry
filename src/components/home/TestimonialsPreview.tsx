import { testimonials } from "@/config/testimonials";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Reveal } from "@/components/shared/AnimatedSection";
import { TestimonialCarousel } from "@/components/testimonials/TestimonialCarousel";
import { TestimonialsEmpty } from "@/components/testimonials/TestimonialsEmpty";

export function TestimonialsPreview() {
  return (
    <section className="section-y bg-white" aria-labelledby="testimonials-title">
      <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:items-center lg:gap-14">
        <SectionHeading eyebrow="Testimonials" title={<span id="testimonials-title">What Our Clients Say</span>} />
        <Reveal>{testimonials.length > 0 ? <TestimonialCarousel items={testimonials} /> : <TestimonialsEmpty compact />}</Reveal>
      </div>
    </section>
  );
}

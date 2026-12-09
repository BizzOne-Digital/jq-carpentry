import { images } from "@/config/images";
import { testimonials } from "@/config/testimonials";
import { pageMetadata } from "@/lib/seo";
import { InnerHero } from "@/components/shared/InnerHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Stagger, RevealItem, Reveal } from "@/components/shared/AnimatedSection";
import { TestimonialCard } from "@/components/testimonials/TestimonialCard";
import { TestimonialsEmpty } from "@/components/testimonials/TestimonialsEmpty";
import { CTA } from "@/components/shared/CTA";

export const metadata = pageMetadata({
  title: "Testimonials",
  description: "Read what customers say about their kitchen, bathroom, tile and custom cabinet projects with JQ Carpentry LLC.",
  path: "/testimonials",
  image: images.testimonialsBanner.src,
});

export default function TestimonialsPage() {
  return (
    <>
      <InnerHero title="Hear From Our Customers" description="Real feedback from homeowners we have worked with." image={images.testimonialsBanner} crumb="Testimonials" eyebrow="Testimonials" />
      <section className="section-y bg-ivory" aria-labelledby="reviews-title">
        <div className="container-x">
          <SectionHeading eyebrow="Customer Feedback" title={<span id="reviews-title">What Our Clients Say</span>} align="center" />
          {testimonials.length > 0 ? (
            <Stagger as="ul" className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {testimonials.map((t) => (
                <RevealItem as="li" key={t.id}><TestimonialCard t={t} /></RevealItem>
              ))}
            </Stagger>
          ) : (
            <Reveal className="mx-auto mt-12 max-w-3xl"><TestimonialsEmpty /></Reveal>
          )}
        </div>
      </section>
      <CTA />
    </>
  );
}

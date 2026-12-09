import { Hero } from "@/components/home/Hero";
import { ServiceCards } from "@/components/home/ServiceCards";
import { AboutPreview } from "@/components/home/AboutPreview";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProjectGallery } from "@/components/home/ProjectGallery";
import { TestimonialsPreview } from "@/components/home/TestimonialsPreview";
import { ProjectProcess } from "@/components/shared/ProjectProcess";
import { CTA } from "@/components/shared/CTA";
import { pageMetadata } from "@/lib/seo";

export const metadata = {
  ...pageMetadata({
    title: "JQ Carpentry LLC | Kitchen & Bathroom Remodeling, Tile & Custom Cabinets",
    description: "Kitchen remodeling, bathroom remodeling, professional tile installation and custom cabinet building and installation. Call (704) 621-3201 or request a free quote.",
    path: "/",
  }),
  title: { absolute: "JQ Carpentry LLC | Kitchen & Bathroom Remodeling, Tile & Custom Cabinets" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <section aria-labelledby="services-strip-title" className="relative z-10 bg-white pt-6 md:pt-8">
        <h2 id="services-strip-title" className="sr-only">Our Services</h2>
        <div className="container-x">
          <ServiceCards />
        </div>
      </section>
      <AboutPreview />
      <WhyChooseUs />
      <ProjectProcess />
      <div className="bg-ivory/60"><ProjectGallery /></div>
      <TestimonialsPreview />
      <CTA />
    </>
  );
}

import { images } from "@/config/images";
import { pageMetadata } from "@/lib/seo";
import { InnerHero } from "@/components/shared/InnerHero";
import { CompanyIntroduction } from "@/components/about/CompanyIntroduction";
import { Mission } from "@/components/about/Mission";
import { Values } from "@/components/about/Values";
import { ServiceCards } from "@/components/home/ServiceCards";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ProjectProcess } from "@/components/shared/ProjectProcess";
import { CTA } from "@/components/shared/CTA";

export const metadata = pageMetadata({
  title: "About Us",
  description: "Meet JQ Carpentry LLC — a carpentry and remodeling business focused on kitchen and bathroom remodels, tile installation and custom cabinets.",
  path: "/about",
  image: images.aboutBanner.src,
});

export default function AboutPage() {
  return (
    <>
      <InnerHero title="About JQ Carpentry LLC" description="Thoughtful remodeling and custom carpentry, built with care." image={images.aboutBanner} crumb="About Us" eyebrow="Our Story" />
      <CompanyIntroduction />
      <Mission />
      <Values />
      <section className="section-y" aria-labelledby="what-we-do-title">
        <div className="container-x">
          <SectionHeading eyebrow="What We Do" title={<span id="what-we-do-title">Our Core Services</span>} intro="Four focused services, each handled with the same attention to detail." />
          <ServiceCards className="mt-10" />
        </div>
      </section>
      <div className="border-t border-line"><ProjectProcess /></div>
      <CTA title="Let's Bring Your Vision to Life." description="Tell us about your kitchen, bathroom, tile or cabinet project and request a personalized quote." />
    </>
  );
}

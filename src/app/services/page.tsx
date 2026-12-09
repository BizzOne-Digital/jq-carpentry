import { images } from "@/config/images";
import { services } from "@/config/services";
import { business } from "@/config/business";
import { pageMetadata, JsonLd } from "@/lib/seo";
import { InnerHero } from "@/components/shared/InnerHero";
import { ServicesList } from "@/components/services/ServicesList";
import { FAQ } from "@/components/shared/FAQ";
import { CTA } from "@/components/shared/CTA";
import { faqs } from "@/config/services";

export const metadata = pageMetadata({
  title: "Kitchen & Bathroom Remodeling, Tile Installation & Custom Cabinets",
  description: "Professional kitchen remodeling, bathroom remodeling, tile installation and custom cabinet building and installation. Request a personalized quote from JQ Carpentry LLC.",
  path: "/services",
  image: images.servicesBanner.src,
});

const ld = {
  "@context": "https://schema.org",
  "@graph": [
    ...services.map((s) => ({
      "@type": "Service",
      "@id": `${business.siteUrl}/services#${s.slug}`,
      name: s.title,
      serviceType: s.title,
      description: s.description,
      provider: { "@id": `${business.siteUrl}/#business` },
    })),
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function ServicesPage() {
  return (
    <>
      <InnerHero title="Professional Remodeling & Carpentry Services" description="Thoughtful craftsmanship and personalized solutions for your home." image={images.servicesBanner} crumb="Services" eyebrow="What We Offer" />
      <ServicesList />
      <FAQ />
      <CTA />
      <JsonLd data={ld} />
    </>
  );
}

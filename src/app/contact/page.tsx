import { Suspense } from "react";
import { images } from "@/config/images";
import { pageMetadata } from "@/lib/seo";
import { InnerHero } from "@/components/shared/InnerHero";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { ContactInformation } from "@/components/contact/ContactInformation";
import { QuoteForm } from "@/components/contact/QuoteForm";

export const metadata = pageMetadata({
  title: "Contact & Request a Quote",
  description: "Request a free, personalized quote for kitchen remodeling, bathroom remodeling, tile installation or custom cabinets. Call (704) 621-3201 or message us on WhatsApp.",
  path: "/contact",
  image: images.contactBanner.src,
});

export default function ContactPage() {
  return (
    <>
      <InnerHero title="Let's Discuss Your Next Project" description="Tell us about your remodeling or carpentry needs and request a personalized quote." image={images.contactBanner} crumb="Contact" eyebrow="Get in Touch" />
      <section id="quote" className="section-y scroll-mt-24 bg-ivory" aria-label="Contact details and quote form">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-14">
          <div>
            <SectionHeading eyebrow="Contact Us" title="We're Here to Help" intro="Reach out the way that suits you best. For the fastest response, call or send us a WhatsApp message with photos of your space." />
            <div className="mt-8"><ContactInformation /></div>
          </div>
          <Suspense fallback={<div className="min-h-[720px] animate-pulse rounded-lg border border-line bg-white" aria-hidden />}>
            <QuoteForm />
          </Suspense>
        </div>
      </section>
    </>
  );
}

import { PencilRuler, ScanSearch, Drill, Gem } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Stagger, RevealItem } from "@/components/shared/AnimatedSection";

const features = [
  { Icon: PencilRuler, title: "Personalized Project Solutions", text: "Every plan starts with your space, your style and how you use the room." },
  { Icon: ScanSearch, title: "Attention to Detail", text: "Clean cuts, aligned tile and tidy finishes — the details that make a remodel look right." },
  { Icon: Drill, title: "Professional Installation", text: "Cabinets, vanities and tile installed with proper prep, level surfaces and care for your home." },
  { Icon: Gem, title: "Quality Materials and Craftsmanship", text: "We help you choose durable materials and build them in with skilled, careful work." },
];

export function WhyChooseUs() {
  return (
    <section className="section-y bg-ivory" aria-labelledby="why-title">
      <div className="container-x">
        <SectionHeading eyebrow="Why Choose Us" title={<span id="why-title">Craftsmanship You Can See and Feel</span>} intro="We keep projects simple to manage and focused on quality from the first conversation to the final walkthrough." align="center" />
        <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {features.map(({ Icon, title, text }) => (
            <RevealItem as="li" key={title} className="group relative overflow-hidden rounded-lg border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy/5">
              <span aria-hidden className="absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <span className="grid size-14 place-items-center rounded-lg bg-gold/10 text-gold transition-colors duration-300 group-hover:bg-gold group-hover:text-white">
                <Icon className="size-7" strokeWidth={1.5} aria-hidden />
              </span>
              <h3 className="mt-5 text-lg font-bold leading-snug">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

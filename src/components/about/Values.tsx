import { Hammer, MessageCircle, BriefcaseBusiness, ScanSearch, HeartHandshake } from "lucide-react";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Stagger, RevealItem } from "@/components/shared/AnimatedSection";

const values = [
  { Icon: Hammer, title: "Craftsmanship", text: "Skilled, careful work that is built to last." },
  { Icon: MessageCircle, title: "Communication", text: "Clear updates and straight answers at every step." },
  { Icon: BriefcaseBusiness, title: "Professionalism", text: "On time, organized and respectful of your home." },
  { Icon: ScanSearch, title: "Attention to Detail", text: "The small finishing touches that make the difference." },
  { Icon: HeartHandshake, title: "Customer-Focused Solutions", text: "Plans built around your needs, style and budget." },
];

export function Values() {
  return (
    <section className="section-y bg-ivory" aria-labelledby="values-title">
      <div className="container-x">
        <SectionHeading eyebrow="Our Values" title={<span id="values-title">What Guides Every Project</span>} align="center" />
        <Stagger as="ul" className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {values.map(({ Icon, title, text }) => (
            <RevealItem as="li" key={title} className="group rounded-lg border border-line bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:border-gold/60 hover:shadow-lg hover:shadow-navy/5">
              <Icon className="mx-auto size-9 text-gold transition-transform duration-300 group-hover:scale-110" strokeWidth={1.4} aria-hidden />
              <h3 className="mt-4 text-base font-bold">{title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed">{text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

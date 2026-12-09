import { ClipboardList, MessagesSquare, Hammer, BadgeCheck } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { Stagger, RevealItem } from "./AnimatedSection";

const steps = [
  { n: "01", title: "Request a Quote", text: "Send your project details by form, phone or WhatsApp.", Icon: ClipboardList },
  { n: "02", title: "Discuss Your Project", text: "We talk through your goals, space, materials and budget.", Icon: MessagesSquare },
  { n: "03", title: "Plan and Build", text: "We prepare the work plan and complete the job with care.", Icon: Hammer },
  { n: "04", title: "Final Project Review", text: "We walk through the finished work with you together.", Icon: BadgeCheck },
];

export function ProjectProcess() {
  return (
    <section className="section-y bg-white" aria-labelledby="process-title">
      <div className="container-x">
        <SectionHeading eyebrow="Our Process" title={<span id="process-title">A Clear, Simple Path From Idea to Finish</span>} align="center" />
        <Stagger as="ul" className="relative mt-14 grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <span aria-hidden className="absolute left-[12.5%] right-[12.5%] top-9 hidden h-px border-t border-dashed border-gold/60 lg:block" />
          {steps.map(({ n, title, text, Icon }) => (
            <RevealItem as="li" key={n} className="group relative text-center">
              <div className="relative mx-auto grid size-[72px] place-items-center rounded-full border border-line bg-white shadow-sm transition-colors duration-300 group-hover:border-gold">
                <Icon className="size-7 text-gold transition-transform duration-300 group-hover:scale-110" strokeWidth={1.5} aria-hidden />
                <span className="absolute -right-1 -top-1 grid size-7 place-items-center rounded-full bg-navy font-display text-[11px] font-bold text-white">{n}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mx-auto mt-2 max-w-[240px] text-[15px] leading-relaxed">{text}</p>
            </RevealItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

import { whyChooseUs } from "@/data/home";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function WhyChooseUs() {
  return (
    <Section tone="surface" labelledBy="why-heading">
      <SectionHeading
        id="why-heading"
        eyebrow="WHY WORK WITH US"
        title="A Development Partner Focused on Your Success"
        description="We combine practical engineering experience, modern technologies and a collaborative approach to turn your ideas into dependable software."
      />
      <ul className="mt-14 grid gap-x-10 gap-y-12 sm:grid-cols-2">
        {whyChooseUs.map((item, i) => (
          <Reveal as="li" key={item.title} direction={i % 2 === 0 ? "left" : "right"} delay={Math.floor(i / 2) * 120} className="flex gap-5">
            <div className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl bg-card text-brand shadow-card ring-1 ring-line">
              <Icon name={item.icon} className="size-6" />
              <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand-solid text-[0.65rem] font-bold text-on-brand">
                {i + 1}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
            </div>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}

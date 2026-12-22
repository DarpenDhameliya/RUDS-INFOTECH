import { whyChooseUs } from "@/data/home";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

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
          <li key={item.title} className="flex gap-5">
            <div className="relative flex size-14 shrink-0 items-center justify-center rounded-2xl bg-white text-brand shadow-card ring-1 ring-line">
              <Icon name={item.icon} className="size-6" />
              <span className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-brand text-[0.65rem] font-bold text-white">
                {i + 1}
              </span>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-ink">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{item.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}

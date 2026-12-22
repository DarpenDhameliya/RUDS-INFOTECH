import { skillCategories } from "@/data/skills";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Technology Expertise showcase. No proficiency meters. Items with `verified: false` are hidden. */
export function SkillsSection({ tone = "white" }: { tone?: "white" | "surface" }) {
  return (
    <Section tone={tone} labelledBy="skills-heading">
      <SectionHeading
        id="skills-heading"
        eyebrow="OUR TECHNOLOGIES"
        title="Technology Expertise"
        description="We work with modern and reliable technologies to build scalable digital products and maintainable software solutions."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((c, ci) => {
          const items = c.items.filter((i) => i.verified !== false);
          return (
            <Reveal key={c.category} direction={(["left", "up", "right"] as const)[ci % 3]} delay={(ci % 3) * 120} className="rounded-3xl border border-line bg-white p-7 shadow-card">
              <div className="flex items-center gap-3">
                <span className="flex size-11 items-center justify-center rounded-xl bg-gradient-to-br from-brand/10 to-accent/10 text-brand">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <h3 className="text-lg font-semibold text-ink">{c.category}</h3>
              </div>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {items.map((s) => (
                  <li key={s.name} className="inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:border-brand/40 hover:text-brand">
                    <Icon name={s.icon} className="size-4 text-brand" />
                    {s.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}

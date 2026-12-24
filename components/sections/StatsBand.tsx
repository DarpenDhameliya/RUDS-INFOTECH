import { overviewServices } from "@/data/services";
import { projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Dark stats band. Every number is counted from the data files (never typed in by hand),
 * so it can't drift out of date or claim anything untrue.
 */
export function StatsBand() {
  const technologyCount = skillCategories.reduce((n, c) => n + c.items.filter((i) => i.verified !== false).length, 0);
  const stats = [
    { label: "SERVICES", value: overviewServices.length, caption: "End-to-end software services" },
    { label: "PROJECTS SHOWCASED", value: projects.length, caption: "Selected work and project experience" },
    { label: "LIVE WEBSITES", value: projects.filter((p) => p.liveUrl).length, caption: "Publicly accessible online" },
    { label: "TECHNOLOGIES", value: technologyCount, caption: "Across frontend, backend and data" },
  ];

  return (
    <section aria-label="Company at a glance" className="relative overflow-hidden bg-deep py-16 sm:py-20">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/60 to-transparent" />
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-8 gap-y-12 px-6 sm:px-8 lg:grid-cols-4 lg:px-10">
        {stats.map((s, i) => (
          <Reveal key={s.label} direction="up" delay={i * 100} className="text-left lg:text-center">
            <p className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-white/55">{s.label}</p>
            <p className="mt-3 text-4xl font-medium tracking-tight text-white sm:text-[2.75rem]">{s.value}</p>
            <p className="mt-3 text-xs leading-snug text-white/55 sm:text-sm">{s.caption}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

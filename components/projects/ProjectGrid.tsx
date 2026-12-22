import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Reveal } from "@/components/ui/Reveal";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {projects.map((p, i) => (
        <Reveal as="li" key={p.id} direction={(["left", "up", "right"] as const)[i % 3]} delay={(i % 3) * 120}>
          <ProjectCard project={p} />
        </Reveal>
      ))}
    </ul>
  );
}

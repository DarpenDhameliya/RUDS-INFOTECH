import type { Project } from "@/data/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function ProjectGrid({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {projects.map((p) => (
        <li key={p.id}><ProjectCard project={p} /></li>
      ))}
    </ul>
  );
}

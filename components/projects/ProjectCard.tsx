import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { Badge } from "@/components/ui/Badge";
import { ProjectMedia } from "@/components/projects/ProjectVisual";
import { StatusBadge } from "@/components/projects/StatusBadge";

export function ProjectCard({ project }: { project: Project }) {
  const href = `/work/${project.slug}`;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift">
      <Link href={href} tabIndex={-1} aria-hidden="true" className="relative block overflow-hidden">
        <div className="transition duration-500 group-hover:scale-[1.03]">
          <ProjectMedia project={project} />
        </div>
        <StatusBadge project={project} className="absolute right-4 top-4" />
      </Link>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand">{project.category}</p>
        <h3 className="mt-2 text-2xl font-bold text-ink">
          <Link href={href} className="hover:text-brand">{project.title}</Link>
        </h3>
        <p className="mt-1 text-sm font-semibold text-ink/80">{project.tagline}</p>
        <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{project.shortDescription}</p>

        {project.technologies && (
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
            {project.technologies.map((t) => (<li key={t}><Badge>{t}</Badge></li>))}
          </ul>
        )}

        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          <Link href={href} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand">
            View Case Study<span className="sr-only">: {project.title}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted transition-colors hover:text-brand"
            >
              Visit Website<span className="sr-only"> for {project.title} (opens in a new tab)</span>
              <ExternalLink className="size-3.5" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

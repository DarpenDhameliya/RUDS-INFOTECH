"use client";

import { useState } from "react";
import { projectFilters, type Project, type ProjectFilterKey } from "@/data/projects";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { cn } from "@/lib/utils";

/**
 * Client-side filter tabs. "All Projects" shows featured projects first, then the rest;
 * any other filter shows a single grid of matching projects.
 */
export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<ProjectFilterKey | "all">("all");
  const featured = projects.filter((p) => p.featured);
  const others = projects.filter((p) => !p.featured);
  const matches = active === "all" ? projects : projects.filter((p) => p.filters.includes(active));

  return (
    <div>
      <div role="group" aria-label="Filter projects" className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        {projectFilters.map((f) => {
          const pressed = f.key === active;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={pressed}
              onClick={() => setActive(f.key)}
              className={cn(
                "shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors",
                pressed ? "border-brand-solid bg-brand-solid text-on-brand shadow-md shadow-brand/20" : "border-line bg-card text-muted hover:border-brand/40 hover:text-brand",
              )}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-muted" role="status" aria-live="polite">
        Showing {matches.length} {matches.length === 1 ? "project" : "projects"}
      </p>

      <div className="mt-8">
        {active === "all" ? (
          <div className="space-y-14">
            <section aria-labelledby="featured-projects-heading">
              <h2 id="featured-projects-heading" className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-brand">Featured Projects</h2>
              <ProjectGrid projects={featured} />
            </section>
            {others.length > 0 && (
              <section aria-labelledby="more-projects-heading">
                <h2 id="more-projects-heading" className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-brand">More Projects</h2>
                <ProjectGrid projects={others} />
              </section>
            )}
          </div>
        ) : matches.length > 0 ? (
          <ProjectGrid projects={matches} />
        ) : (
          <p className="rounded-3xl border border-dashed border-line bg-card p-12 text-center text-muted">No projects in this category yet.</p>
        )}
      </div>
    </div>
  );
}

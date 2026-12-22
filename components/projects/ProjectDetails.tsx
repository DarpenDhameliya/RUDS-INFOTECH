import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ExternalLink, Lock } from "lucide-react";
import { workDisclaimer, type Project } from "@/data/projects";
import { technologyIcons } from "@/data/skills";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { ProjectMedia, ProjectVisual, mockupLabels } from "@/components/projects/ProjectVisual";
import { StatusBadge } from "@/components/projects/StatusBadge";
import { cn } from "@/lib/utils";

function CheckList({ items, cols }: { items: string[]; cols?: boolean }) {
  return (
    <ul className={cn("space-y-3", cols && "sm:grid sm:grid-cols-2 sm:gap-x-8 sm:space-y-0 sm:gap-y-3")}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3 text-ink">
          <span className="mt-1 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
            <Check className="size-3" aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function LiveLink({ project, className }: { project: Project; className?: string }) {
  if (project.liveUrl) {
    return (
      <a
        href={project.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className={cn("group inline-flex items-center justify-center gap-2 rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/25 transition hover:-translate-y-0.5 hover:bg-brand-dark", className)}
      >
        {project.liveLabel ?? "Visit Live Website"}
        <ExternalLink className="size-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <span className={cn("inline-flex items-center justify-center gap-2 rounded-full border border-slate-300 bg-slate-100 px-6 py-3 text-sm font-semibold text-slate-700", className)}>
      <Lock className="size-4" aria-hidden="true" /> Private Project
    </span>
  );
}

export function ProjectDetails({ project }: { project: Project }) {
  const facts: Array<[string, string]> = [
    ["Status", project.statusLabel],
    ["Contribution", project.role],
    ...(project.engagement ? ([["Engagement", project.engagement]] as Array<[string, string]>) : []),
    ...(project.duration ? ([["Engagement period", project.duration]] as Array<[string, string]>) : []),
    ...(project.client ? ([["Client", project.client]] as Array<[string, string]>) : []),
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-surface pb-12 pt-28 sm:pt-36">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <Container className="relative">
          <Link href="/work" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-brand">
            <ArrowLeft className="size-4" aria-hidden="true" /> Back to Our Work
          </Link>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <StatusBadge project={project} />
            <span className="text-sm font-semibold uppercase tracking-wider text-brand">{project.category}</span>
          </div>
          <h1 className="mt-4 text-balance text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">{project.title}</h1>
          <p className="mt-3 text-xl font-semibold text-ink/80">{project.tagline}</p>
          <p className="mt-4 max-w-3xl text-pretty text-lg leading-relaxed text-muted">{project.shortDescription}</p>
          <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <LiveLink project={project} />
            <ButtonLink href="/contact" variant="secondary">Discuss a Similar Project</ButtonLink>
          </div>
          <div className="mt-10 overflow-hidden rounded-[2rem] border border-line shadow-lift">
            <ProjectMedia project={project} priority className="!aspect-[16/9]" />
          </div>
        </Container>
      </section>

      {/* Overview + key facts */}
      <Section labelledBy="overview-heading">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <div>
            <h2 id="overview-heading" className="text-3xl font-bold tracking-tight">{project.overviewTitle ?? "Project Overview"}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted sm:text-lg">
              {project.overview.map((p) => (<p key={p}>{p}</p>))}
            </div>
          </div>
          <aside aria-label="Project facts" className="h-fit rounded-3xl border border-line bg-surface p-7">
            <dl className="space-y-5 text-sm">
              {facts.map(([k, v]) => (
                <div key={k}><dt className="text-muted">{k}</dt><dd className="mt-1 font-semibold text-ink">{v}</dd></div>
              ))}
              <div><dt className="text-muted">Category</dt><dd className="mt-1 font-semibold text-ink">{project.category}</dd></div>
            </dl>
            {project.accessNote && <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-muted">{project.accessNote}</p>}
            <p className="mt-4 text-xs leading-relaxed text-muted">{workDisclaimer}</p>
          </aside>
        </div>
      </Section>

      {/* Case-study sections */}
      {project.sections.map((s, i) => (
        <Section key={s.title} tone={i % 2 === 0 ? "surface" : "white"} labelledBy={`s${i}-heading`} className="!py-14 sm:!py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-brand">{String(i + 1).padStart(2, "0")}</p>
              <h2 id={`s${i}-heading`} className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{s.title}</h2>
            </div>
            <div>
              {s.body && <p className="leading-relaxed text-muted sm:text-lg">{s.body}</p>}
              {s.points && <div className={s.body ? "mt-6" : ""}><CheckList items={s.points} cols={s.points.length > 4} /></div>}
            </div>
          </div>
        </Section>
      ))}

      {/* Visuals */}
      <Section labelledBy="visuals-heading">
        <SectionHeading
          id="visuals-heading"
          eyebrow={project.gallery?.length ? "SCREENSHOTS" : "ILLUSTRATIVE MOCKUPS"}
          title={project.gallery?.length ? "Project Screenshots" : "Interface Concepts"}
          description={
            project.gallery?.length
              ? undefined
              : "These are illustrative mockups, not actual screenshots. They contain no real customer or business data. Approved screenshots will replace them."
          }
        />
        <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {project.gallery?.length
            ? project.gallery.map((img) => (
                <li key={img.src} className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line shadow-card">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-cover" />
                </li>
              ))
            : project.mockups.map((kind) => (
                <li key={kind}>
                  <figure>
                    <ProjectVisual kind={kind} showLabel={false} className="rounded-3xl border border-line shadow-card" />
                    <figcaption className="mt-3 text-center text-sm text-muted">{mockupLabels[kind]} — illustrative mockup</figcaption>
                  </figure>
                </li>
              ))}
        </ul>
      </Section>

      {/* Responsibilities + stack */}
      <Section tone="surface" labelledBy="resp-heading">
        <div className={cn("grid gap-12", project.technologies && "lg:grid-cols-[1.3fr_1fr] lg:gap-16")}>
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-brand">PROJECT CONTRIBUTION</p>
            <h2 id="resp-heading" className="mt-2 text-3xl font-bold tracking-tight">Key Responsibilities</h2>
            <p className="mt-4 text-muted"><span className="font-semibold text-ink">Contribution:</span> {project.role}</p>
            <div className="mt-6"><CheckList items={project.responsibilities} /></div>
          </div>
          {project.technologies && (
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-brand">BUILT WITH</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Technology Stack</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                {project.technologies.map((t) => (
                  <li key={t} className="flex items-center gap-3 rounded-2xl border border-line bg-white px-4 py-3 shadow-card">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={technologyIcons[t] ?? "code"} className="size-5" /></span>
                    <span className="text-sm font-semibold text-ink">{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </Section>

      {/* Live website / private status */}
      <Section labelledBy="live-heading" className="!py-14 sm:!py-16">
        <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-8 text-center shadow-card sm:p-10">
          <h2 id="live-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">{project.liveUrl ? "Live Website" : "Private Project"}</h2>
          <p className="mt-3 leading-relaxed text-muted">
            {project.accessNote ?? (project.liveUrl ? "This project is publicly accessible online." : "")}
            {!project.liveUrl && " Visuals on this page are illustrative mockups."}
          </p>
          <div className="mt-6 flex justify-center"><LiveLink project={project} /></div>
        </div>
      </Section>
    </>
  );
}

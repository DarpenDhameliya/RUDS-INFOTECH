import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ExternalLink, Lock } from "lucide-react";
import { workDisclaimer, type Project } from "@/data/projects";
import { technologyIcons } from "@/data/skills";
import { ButtonLink } from "@/components/ui/Button";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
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
        className={cn("group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-solid to-accent-deep text-on-brand px-6 py-3 text-sm font-semibold shadow-lg shadow-brand-solid/30 transition hover:-translate-y-0.5 hover:brightness-110", className)}
      >
        {project.liveLabel ?? "Visit Live Website"}
        <ExternalLink className="size-4" aria-hidden="true" />
        <span className="sr-only">(opens in a new tab)</span>
      </a>
    );
  }
  return (
    <span className={cn("inline-flex items-center justify-center gap-2 rounded-full border border-line bg-card px-6 py-3 text-sm font-semibold text-muted", className)}>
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
      <section className="relative overflow-hidden bg-surface/70 pt-28 sm:pt-36">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <Container className="relative pb-10 sm:pb-12">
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
        </Container>
      </section>

      {/* Image band: top half sits on the hero shade, bottom half on the page's white, so it bridges the two. */}
      <div className="bg-gradient-to-b from-surface/70 from-50% to-transparent to-50%">
        <Container>
          <Reveal direction="zoom" className="overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-lift">
            {project.thumbnail && (
              <div className="flex items-center gap-3 border-b border-line bg-surface px-4 py-3">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="size-3 rounded-full bg-[#ff5f57]" />
                  <span className="size-3 rounded-full bg-[#febc2e]" />
                  <span className="size-3 rounded-full bg-[#28c840]" />
                </span>
                {project.liveUrl && (
                  <span className="min-w-0 flex-1 truncate rounded-full border border-line bg-card px-4 py-1 text-center text-xs text-muted">
                    {new URL(project.liveUrl).hostname}
                  </span>
                )}
              </div>
            )}
            <ProjectMedia project={project} priority sizes="(min-width: 1280px) 1200px, 100vw" className={project.thumbnail ? "!aspect-[2/1]" : "!aspect-[16/9]"} />
          </Reveal>
        </Container>
      </div>

      {/* Overview + key facts */}
      <Section labelledBy="overview-heading" className="!pt-14 sm:!pt-16">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <Reveal direction="left">
            <h2 id="overview-heading" className="text-3xl font-bold tracking-tight">{project.overviewTitle ?? "Project Overview"}</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted sm:text-lg">
              {project.overview.map((p) => (<p key={p}>{p}</p>))}
            </div>
          </Reveal>
          <Reveal as="aside" direction="right" delay={150} aria-label="Project facts" className="h-fit rounded-3xl border border-line bg-surface p-7 shadow-card lg:sticky lg:top-28">
            <h3 className="text-xs font-semibold tracking-[0.2em] text-brand">PROJECT FACTS</h3>
            <dl className="mt-4 divide-y divide-line text-sm">
              {facts.map(([k, v]) => (
                <div key={k} className="py-3.5 first:pt-0"><dt className="text-muted">{k}</dt><dd className="mt-1 font-semibold text-ink">{v}</dd></div>
              ))}
              <div className="py-3.5 pb-0"><dt className="text-muted">Category</dt><dd className="mt-1 font-semibold text-ink">{project.category}</dd></div>
            </dl>
            {project.accessNote && <p className="mt-6 border-t border-line pt-5 text-sm leading-relaxed text-muted">{project.accessNote}</p>}
            <p className="mt-4 text-xs leading-relaxed text-muted">{workDisclaimer}</p>
          </Reveal>
        </div>
      </Section>

      {/* Case-study sections */}
      {project.sections.map((s, i) => (
        <Section key={s.title} tone={i % 2 === 0 ? "surface" : "white"} labelledBy={`s${i}-heading`} className="!py-14 sm:!py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_2fr] lg:gap-16">
            <Reveal direction="left">
              <p className="text-xs font-semibold tracking-[0.2em] text-brand">{String(i + 1).padStart(2, "0")}</p>
              <h2 id={`s${i}-heading`} className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{s.title}</h2>
            </Reveal>
            <Reveal direction="right" delay={120}>
              {s.body && <p className="leading-relaxed text-muted sm:text-lg">{s.body}</p>}
              {s.points && <div className={s.body ? "mt-6" : ""}><CheckList items={s.points} cols={s.points.length > 4} /></div>}
            </Reveal>
          </div>
        </Section>
      ))}

      {/* Verified results + client quote: rendered only when real data is provided in data/projects.ts */}
      {!!project.results?.length && (
        <Section labelledBy="results-heading" className="!py-14 sm:!py-16">
          <h2 id="results-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">Results</h2>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {project.results.map((r) => (
              <div key={r.label} className="rounded-3xl border border-line bg-card p-6 shadow-card">
                <dt className="text-sm text-muted">{r.label}</dt>
                <dd className="mt-2 text-4xl font-extrabold tracking-tight text-brand">{r.value}</dd>
              </div>
            ))}
          </dl>
        </Section>
      )}
      {project.testimonial && (
        <Section tone="surface" labelledBy="quote-heading" className="!py-14 sm:!py-16">
          <h2 id="quote-heading" className="sr-only">Client feedback</h2>
          <figure className="mx-auto max-w-3xl text-center">
            <blockquote className="text-balance text-2xl font-medium leading-snug text-ink sm:text-3xl">“{project.testimonial.quote}”</blockquote>
            <figcaption className="mt-5 text-sm text-muted">
              <span className="font-semibold text-ink">{project.testimonial.name}</span>
              {project.testimonial.role ? ", " + project.testimonial.role : ""}
            </figcaption>
          </figure>
        </Section>
      )}

      {/* Visuals */}
      {!!project.gallery?.length && (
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
      )}

      {/* Responsibilities + stack */}
      <Section tone="surface" labelledBy="resp-heading">
        <div className={cn("grid gap-12", project.technologies && "lg:grid-cols-[1.3fr_1fr] lg:gap-16")}>
          <Reveal direction="left">
            <p className="text-xs font-semibold tracking-[0.2em] text-brand">PROJECT CONTRIBUTION</p>
            <h2 id="resp-heading" className="mt-2 text-3xl font-bold tracking-tight">Key Responsibilities</h2>
            <p className="mt-4 text-muted"><span className="font-semibold text-ink">Contribution:</span> {project.role}</p>
            <div className="mt-6"><CheckList items={project.responsibilities} cols={project.responsibilities.length > 4 && !project.technologies} /></div>
          </Reveal>
          {project.technologies && (
            <Reveal direction="right" delay={150}>
              <p className="text-xs font-semibold tracking-[0.2em] text-brand">BUILT WITH</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight">Technology Stack</h2>
              <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                {project.technologies.map((t, ti) => (
                  <Reveal as="li" key={t} direction="up" delay={250 + ti * 70} className="flex items-center gap-3 rounded-2xl border border-line bg-card px-4 py-3 shadow-card">
                    <span className="flex size-9 items-center justify-center rounded-xl bg-brand/10 text-brand"><Icon name={technologyIcons[t] ?? "code"} className="size-5" /></span>
                    <span className="text-sm font-semibold text-ink">{t}</span>
                  </Reveal>
                ))}
              </ul>
            </Reveal>
          )}
        </div>
      </Section>

      {/* Live website / private status */}
      <Section labelledBy="live-heading" className="!py-14 sm:!py-16">
        <Reveal direction="zoom" className="mx-auto max-w-3xl rounded-3xl border border-line bg-card p-8 text-center shadow-card sm:p-10">
          <h2 id="live-heading" className="text-2xl font-bold tracking-tight sm:text-3xl">{project.liveUrl ? "Live Website" : "Private Project"}</h2>
          <p className="mt-3 leading-relaxed text-muted">
            {project.accessNote ?? (project.liveUrl ? "This project is publicly accessible online." : "")}
            {!project.liveUrl && " Visuals on this page are illustrative mockups."}
          </p>
          <div className="mt-6 flex justify-center"><LiveLink project={project} /></div>
        </Reveal>
      </Section>
    </>
  );
}

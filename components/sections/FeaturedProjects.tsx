import { getFeaturedProjects, workDisclaimer } from "@/data/projects";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectGrid } from "@/components/projects/ProjectGrid";

export function FeaturedProjects() {
  return (
    <Section labelledBy="featured-heading">
      <SectionHeading
        id="featured-heading"
        eyebrow="SELECTED WORK"
        title="Selected Work & Project Experience"
        description="Explore a selection of software projects and digital solutions that demonstrate our technical capabilities across business applications, e-commerce platforms, dashboards and custom software."
      />
      <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-muted">{workDisclaimer}</p>
      <div className="mt-12">
        <ProjectGrid projects={getFeaturedProjects()} />
      </div>
      <div className="mt-12 text-center">
        <ButtonLink href="/work" variant="secondary" arrow>Explore All Projects</ButtonLink>
      </div>
    </Section>
  );
}

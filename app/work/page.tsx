import type { Metadata } from "next";
import { projects, workDisclaimer } from "@/data/projects";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = buildMetadata({
  title: "Our Work — Project Case Studies",
  description:
    "Explore selected software projects: a claims management SaaS, business websites, an examination platform, a property management application and a gaming website.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Our Work", path: "/work" }])} />
      <PageHero
        eyebrow="OUR WORK"
        title="Selected Work & Project Experience"
        description="Explore a selection of software projects and digital solutions that demonstrate our technical capabilities across business applications, e-commerce platforms, dashboards and custom software."
      />
      <Section labelledBy="projects-heading" className="!pt-12">
        <h2 id="projects-heading" className="sr-only">Projects</h2>
        <p className="mx-auto mb-8 max-w-3xl text-center text-sm text-muted">{workDisclaimer}</p>
        <ProjectFilter projects={projects} />
      </Section>
      <FinalCTA
        title="Have a Similar Project in Mind?"
        description="Share your idea and requirements and we will explore how to build it together."
        primary={{ label: "Discuss Your Project", href: "/contact" }}
        secondary={{ label: "Explore Our Services", href: "/services" }}
      />
    </>
  );
}

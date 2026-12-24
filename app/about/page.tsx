import type { Metadata } from "next";
import Image from "next/image";
import { team, values } from "@/data/team";
import { aboutStudio } from "@/data/home";
import { company } from "@/data/company";
import { siteConfig } from "@/data/site-config";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Icon } from "@/components/ui/Icon";
import { JsonLd } from "@/components/ui/JsonLd";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = buildMetadata({
  title: "About Us — Your Technology Partner",
  description: `${siteConfig.brandName} combines technical expertise, thoughtful planning and practical development to build reliable, scalable and easy-to-use digital products for businesses.`,
  path: "/about",
});

function initials(name: string) {
  return name.split(/\s+/).map((p) => p[0]).slice(0, 2).join("").toUpperCase();
}

export default function AboutPage() {
  const { about } = company;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About Us", path: "/about" }])} />
      <PageHero
        eyebrow={about.eyebrow}
        title={about.heading}
        description={`${siteConfig.brandName} builds modern web applications and custom software for businesses.`}
      />

      <Section labelledBy="story-heading">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left">
            <SectionHeading id="story-heading" align="left" eyebrow="WHO WE ARE" title={`About ${siteConfig.brandName}`} />
            <div className="mt-6 space-y-4 leading-relaxed text-muted sm:text-lg">
              {about.paragraphs.map((p) => (<p key={p}>{p}</p>))}
            </div>
          </Reveal>
          <Reveal direction="right" delay={150} className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={aboutStudio.image.src} alt={aboutStudio.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </Reveal>
        </div>
      </Section>

      <Section tone="surface" labelledBy="focus-heading">
        <SectionHeading id="focus-heading" eyebrow="OUR APPROACH" title="What Guides Our Work" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {about.focusAreas.map((f, i) => (
            <Reveal as="li" key={f.title} direction={(["left", "up", "right"] as const)[i % 3]} delay={(i % 3) * 120}>
              <div className="h-full rounded-3xl border border-line bg-card p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon name={f.icon} className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{f.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <SkillsSection />

      {team.length > 0 && (
        <Section tone="surface" labelledBy="team-heading">
          <SectionHeading id="team-heading" eyebrow="OUR TEAM" title="The People Behind Our Solutions" />
          <div className="mx-auto mt-12 grid max-w-4xl gap-8 md:grid-cols-2">
            {team.map((m) => (
              <article key={m.name} className="rounded-3xl border border-line bg-card p-8 shadow-card">
                <div className="flex items-center gap-5">
                  {m.image ? (
                    <Image src={m.image.src} alt={m.image.alt} width={96} height={96} className="size-24 rounded-2xl object-cover" />
                  ) : (
                    <div aria-hidden="true" className="flex size-24 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-solid to-accent-deep text-3xl font-bold text-on-brand">
                      {initials(m.name)}
                    </div>
                  )}
                  <div>
                    <h3 className="text-xl font-bold text-ink">{m.name}</h3>
                    <p className="mt-1 text-sm font-medium text-brand">{m.role}</p>
                  </div>
                </div>
                <p className="mt-6 leading-relaxed text-muted">{m.bio}</p>
              </article>
            ))}
          </div>
        </Section>
      )}

      <Section tone={team.length > 0 ? "white" : "surface"} labelledBy="values-heading">
        <SectionHeading id="values-heading" eyebrow="OUR VALUES" title="How We Work" />
        <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal as="li" key={v.title} direction={(["left", "up", "right"] as const)[i % 3]} delay={(i % 3) * 120}>
              <div className="h-full rounded-3xl border border-line bg-card p-7 shadow-card transition duration-300 hover:-translate-y-1 hover:shadow-lift">
              <span className="flex size-12 items-center justify-center rounded-2xl bg-brand/10 text-brand">
                <Icon name={v.icon} className="size-6" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-ink">{v.title}</h3>
              <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{v.text}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FinalCTA
        title="Let's Create Something Together."
        description="Tell us about your project and we will get back to you to discuss the next steps."
        primary={{ label: "Start a Project", href: "/contact" }}
        secondary={{ label: "See Our Work", href: "/work" }}
      />
    </>
  );
}

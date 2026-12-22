import Image from "next/image";
import { aboutStudio } from "@/data/home";
import { company } from "@/data/company";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

export function AboutSection() {
  const { about } = company;
  return (
    <Section tone="surface" labelledBy="about-heading">
      <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
        <Reveal direction="left">
          <SectionHeading id="about-heading" align="left" eyebrow={about.eyebrow} title={about.heading} />
          <div className="mt-6 space-y-4 leading-relaxed text-muted">
            {about.paragraphs.map((p) => (<p key={p}>{p}</p>))}
          </div>
          <ul className="mt-8 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {about.focusAreas.map((f) => (
              <li key={f.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-lg bg-brand/10 text-brand">
                  <Icon name={f.icon} className="size-4" />
                </span>
                <span className="text-sm font-semibold leading-snug text-ink">{f.title}</span>
              </li>
            ))}
          </ul>
          <div className="mt-9">
            <ButtonLink href="/about" arrow>More About Us</ButtonLink>
          </div>
        </Reveal>

        <Reveal direction="right" delay={150} className="relative pb-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lift">
            <Image src={aboutStudio.image.src} alt={aboutStudio.image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          </div>
          <div className="absolute inset-x-4 bottom-0 grid gap-3 rounded-2xl border border-line bg-white/95 p-4 shadow-card backdrop-blur sm:inset-x-8 sm:grid-cols-2">
            {aboutStudio.capabilities.map((c) => (
              <div key={c.title} className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand/10 text-brand">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold leading-tight text-ink">{c.title}</p>
                  <p className="mt-0.5 text-xs text-muted">{c.text}</p>
                </div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

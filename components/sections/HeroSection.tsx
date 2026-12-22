import { Check } from "lucide-react";
import { hero } from "@/data/home";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";

export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden bg-gradient-to-b from-surface to-white pb-16 pt-28 sm:pb-24 sm:pt-36 lg:pt-40">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <Container className="relative grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-8">
        <Reveal direction="left">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/15 bg-white px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-brand shadow-sm sm:text-xs">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-heading" className="mt-6 text-balance text-4xl font-extrabold leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-6xl">
            {hero.headingLead}{" "}
            <span className="bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">{hero.headingAccent}</span>
          </h1>
          <p className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted sm:text-lg">{hero.description}</p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href={hero.primaryCta.href} arrow>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="secondary">{hero.secondaryCta.label}</ButtonLink>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
            {hero.capabilities.map((c) => (
              <li key={c} className="flex items-center gap-2 text-sm font-medium text-ink">
                <span className="flex size-5 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {c}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal direction="right" delay={200}>
          <HeroVisual />
        </Reveal>
      </Container>
    </section>
  );
}

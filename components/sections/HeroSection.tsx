import { Check } from "lucide-react";
import { hero } from "@/data/home";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { HeroVisual } from "@/components/sections/HeroVisual";
import { Reveal } from "@/components/ui/Reveal";
import { Tilt } from "@/components/effects/Tilt";
import { Magnetic } from "@/components/effects/Magnetic";

/** Centered statement hero, followed by a dark "showcase" panel (layout inspired by nugget.com). */
export function HeroSection() {
  return (
    <section aria-labelledby="hero-heading" className="relative overflow-hidden pb-14 pt-32 sm:pb-20 sm:pt-40 lg:pt-44">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <Container className="relative">
        <Reveal direction="up" className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-card px-4 py-1.5 text-[0.7rem] font-semibold tracking-[0.18em] text-brand shadow-sm sm:text-xs">
            <span className="size-1.5 rounded-full bg-brand" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-heading" className="mt-7 text-balance text-4xl font-medium leading-[1.08] tracking-tight text-ink sm:text-6xl lg:text-[4.75rem]">
            {hero.headingLead}{" "}
            <span className="text-shimmer bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent">{hero.headingAccent}</span>
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-base leading-relaxed text-muted sm:text-xl">{hero.description}</p>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
            <Magnetic><ButtonLink href={hero.primaryCta.href} arrow className="btn-shine">{hero.primaryCta.label}</ButtonLink></Magnetic>
            <Magnetic><ButtonLink href={hero.secondaryCta.href} variant="secondary">{hero.secondaryCta.label}</ButtonLink></Magnetic>
          </div>
        </Reveal>

        <Reveal direction="zoom" delay={200} className="mt-14 sm:mt-20">
          <Tilt max={2} glow={false}>
            <div className="overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-b from-deep to-deep/90 shadow-lift">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-8">
                <span className="flex gap-1.5" aria-hidden="true">
                  <span className="size-3 rounded-full bg-white/20" />
                  <span className="size-3 rounded-full bg-white/20" />
                  <span className="size-3 rounded-full bg-white/20" />
                </span>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {hero.floatingTags.map((t) => (
                    <li key={t} className="rounded-full border border-white/10 bg-white/[0.06] px-3 py-1 text-xs font-medium text-white/70">{t}</li>
                  ))}
                </ul>
              </div>
              <div className="grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-6">
                <ul className="space-y-4">
                  {hero.capabilities.map((c) => (
                    <li key={c} className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-5 py-4 text-white">
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand/20 text-brand">
                        <Check className="size-4" aria-hidden="true" />
                      </span>
                      <span className="text-base font-medium sm:text-lg">{c}</span>
                    </li>
                  ))}
                </ul>
                <HeroVisual />
              </div>
            </div>
          </Tilt>
        </Reveal>
      </Container>
    </section>
  );
}

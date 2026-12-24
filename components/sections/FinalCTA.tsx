import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/data/site-config";
import { Reveal } from "@/components/ui/Reveal";

/** Reusable closing CTA band. Every page passes its own copy. */
export function FinalCTA({
  title = "Have a Project in Mind? Let's Build It Together.",
  description = `Tell us about your business requirements and development goals. Let's discuss how ${siteConfig.brandName} can help bring your ideas to life.`,
  primary = { label: "Discuss Your Project", href: "/contact" },
  secondary = { label: "Explore Our Services", href: "/services" },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section aria-labelledby="cta-heading" className="py-16 sm:py-20">
      <Container>
        <Reveal direction="zoom" className="relative overflow-hidden rounded-[2rem] border border-brand/25 bg-gradient-to-br from-brand-solid/35 via-deep to-deep shadow-lift px-6 py-16 text-center text-white sm:px-12 sm:py-20">
          <div aria-hidden="true" className="orb absolute -left-20 -top-20 size-72 rounded-full bg-brand/25 blur-3xl" />
          <div aria-hidden="true" className="orb-slow absolute -bottom-24 -right-16 size-80 rounded-full bg-amber-600/20 blur-3xl" />
          <div className="relative mx-auto max-w-2xl">
            <h2 id="cta-heading" className="text-balance text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">{title}</h2>
            <p className="mt-5 text-pretty text-base leading-relaxed text-white/85 sm:text-lg">{description}</p>
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <ButtonLink href={primary.href} variant="light" arrow>{primary.label}</ButtonLink>
              {secondary && (
                <ButtonLink href={secondary.href} variant="ghost" className="!text-white hover:!text-white/80" arrow>
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

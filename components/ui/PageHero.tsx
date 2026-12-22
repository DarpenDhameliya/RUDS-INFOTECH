import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

/** Shared hero for inner pages (services, work, about, contact). Renders the page <h1>. */
export function PageHero({ eyebrow, title, description }: { eyebrow?: string; title: string; description: string }) {
  return (
    <section className="relative overflow-hidden bg-surface pb-16 pt-32 sm:pb-20 sm:pt-40">
      <div aria-hidden="true" className="bg-grid absolute inset-0" />
      <div aria-hidden="true" className="absolute -top-24 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-gradient-to-br from-brand/15 to-accent/10 blur-3xl" />
      <Container className="relative">
        <SectionHeading as="h1" eyebrow={eyebrow} title={title} description={description} />
      </Container>
    </section>
  );
}

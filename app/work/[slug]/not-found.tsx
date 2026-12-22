import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export default function ProjectNotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-surface pt-24">
      <Container className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-brand">PROJECT NOT FOUND</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">We couldn&apos;t find that project</h1>
        <p className="mx-auto mt-5 max-w-md text-muted">
          The project you are looking for doesn&apos;t exist or may have been renamed. Browse all of our work instead.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="/work" arrow>View All Projects</ButtonLink>
          <ButtonLink href="/" variant="secondary">Back to Home</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

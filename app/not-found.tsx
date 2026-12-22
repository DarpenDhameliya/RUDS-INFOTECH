import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Page Not Found" };

export default function NotFound() {
  return (
    <section className="flex min-h-[70vh] items-center bg-surface pt-24">
      <Container className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-brand">ERROR 404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl">This page could not be found</h1>
        <p className="mx-auto mt-5 max-w-md text-muted">
          The page you are looking for may have moved or no longer exists. Head back home or explore our work.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <ButtonLink href="/" arrow>Back to Home</ButtonLink>
          <ButtonLink href="/work" variant="secondary">Our Work</ButtonLink>
        </div>
      </Container>
    </section>
  );
}

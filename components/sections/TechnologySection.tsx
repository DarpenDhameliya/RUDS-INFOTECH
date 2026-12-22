import { technologies } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";

export function TechnologySection() {
  return (
    <section aria-labelledby="tech-heading" className="border-y border-line bg-white py-10">
      <Container>
        <h2 id="tech-heading" className="text-center text-xs font-semibold tracking-[0.2em] text-muted">
          TECHNOLOGIES WE WORK WITH
        </h2>
        <ul className="mt-7 flex flex-wrap items-center justify-center gap-x-8 gap-y-5 sm:gap-x-12">
          {technologies.map((t, i) => (
            <Reveal as="li" key={t.name} direction="zoom" delay={i * 70} className="flex items-center gap-2.5 text-slate-500 hover:text-brand">
              <Icon name={t.icon} className="size-5" />
              <span className="text-sm font-semibold sm:text-base">{t.name}</span>
            </Reveal>
          ))}
        </ul>
      </Container>
    </section>
  );
}

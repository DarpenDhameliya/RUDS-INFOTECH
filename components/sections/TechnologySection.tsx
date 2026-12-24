import { technologies } from "@/data/home";
import { Container } from "@/components/ui/Container";
import { Icon } from "@/components/ui/Icon";

/** Endless scrolling strip of technologies. Pauses on hover; static for reduced-motion visitors. */
export function TechnologySection() {
  const loop = [...technologies, ...technologies];
  return (
    <section aria-labelledby="tech-heading" className="border-y border-line bg-surface/60 py-10">
      <Container>
        <h2 id="tech-heading" className="text-center text-xs font-semibold tracking-[0.2em] text-muted">
          TECHNOLOGIES WE WORK WITH
        </h2>
      </Container>
      <div className="mt-7 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="marquee">
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 ? "true" : undefined} className="flex shrink-0 items-center gap-x-12 pr-12">
              {loop.map((t, i) => (
                <li key={`${t.name}-${i}`} className="flex items-center gap-2.5 text-muted transition-colors hover:text-brand">
                  <Icon name={t.icon} className="size-5" />
                  <span className="whitespace-nowrap text-sm font-semibold sm:text-base">{t.name}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}

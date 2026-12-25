import Image from "next/image";
import { Check } from "lucide-react";
import type { Service } from "@/data/services";
import { Badge } from "@/components/ui/Badge";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Container";
import { cn } from "@/lib/utils";
import { Reveal } from "@/components/ui/Reveal";

/** One detailed service block. `reverse` flips image/text sides for visual rhythm. */
export function ServiceDetail({ service, reverse, tone }: { service: Service; reverse: boolean; tone: "white" | "surface" }) {
  const headingId = `${service.slug}-heading`;
  return (
    <Section id={service.slug} tone={tone} labelledBy={headingId} className="scroll-mt-16 !py-16 sm:!py-20">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-20">
        <Reveal direction={reverse ? "right" : "left"} className={cn(reverse && "lg:order-2")}>
          <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-solid to-accent-deep text-on-brand shadow-lg shadow-brand/25">
            <Icon name={service.icon} className="size-6" />
          </span>
          <h2 id={headingId} className="mt-5 text-balance text-3xl font-bold tracking-tight text-ink sm:text-4xl">{service.title}</h2>
          <p className="mt-4 leading-relaxed text-muted sm:text-lg">{service.description}</p>

          <ul className="mt-6 grid gap-3 sm:grid-cols-2">
            {service.features.map((f) => (
              <li key={f} className="flex items-start gap-3 text-sm text-ink">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand">
                  <Check className="size-3" aria-hidden="true" />
                </span>
                {f}
              </li>
            ))}
          </ul>

          <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${service.title} technologies`}>
            {service.technologies.map((t) => (
              <li key={t}><Badge tone="brand">{t}</Badge></li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink href={`/services/${service.slug}`} arrow>Read the Full Guide</ButtonLink>
            <Link href="/contact" className="text-sm font-semibold text-brand hover:underline">Discuss this service</Link>
          </div>
        </Reveal>

        <Reveal direction={reverse ? "left" : "right"} delay={150} className={cn("relative", reverse && "lg:order-1")}>
          <div aria-hidden="true" className={cn("absolute -inset-3 -z-0 rounded-[2rem] bg-gradient-to-br from-brand/15 to-accent/10", reverse ? "-rotate-2" : "rotate-2")} />
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem] shadow-lift">
            <Image src={service.image.src} alt={service.image.alt} fill sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

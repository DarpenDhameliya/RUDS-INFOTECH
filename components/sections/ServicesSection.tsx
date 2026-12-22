import { overviewServices } from "@/data/services";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { Reveal } from "@/components/ui/Reveal";

export function ServicesSection() {
  return (
    <Section tone="surface" labelledBy="services-heading" id="services-overview">
      <SectionHeading
        id="services-heading"
        eyebrow="OUR SERVICES"
        title="Digital Solutions Designed Around Your Business."
        description="We combine modern technologies and practical engineering expertise to deliver software solutions that solve business challenges."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {overviewServices.map((s, i) => (
          <Reveal key={s.slug} direction="up" delay={(i % 4) * 110} className="h-full">
            <ServiceCard slug={s.slug} title={s.title} description={s.summary} icon={s.icon} technologies={s.technologies} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

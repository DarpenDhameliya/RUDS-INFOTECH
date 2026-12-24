import { overviewServices } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StickyHorizontalScroll } from "@/components/ui/StickyHorizontalScroll";
import { ServiceCard } from "@/components/services/ServiceCard";

/**
 * Services overview. On desktop the section pins while the visitor scrolls and the service
 * cards slide sideways (two visible at a time); afterwards the page continues scrolling down.
 */
export function ServicesSection() {
  return (
    <StickyHorizontalScroll
      id="services-overview"
      labelledBy="services-heading"
      header={
        <SectionHeading
          id="services-heading"
          eyebrow="OUR SERVICES"
          title="Digital Solutions Designed Around Your Business."
          description="We combine modern technologies and practical engineering expertise to deliver software solutions that solve business challenges."
        />
      }
    >
      {overviewServices.map((s) => (
        <ServiceCard key={s.slug} slug={s.slug} title={s.title} description={s.summary} icon={s.icon} technologies={s.technologies} image={s.image} />
      ))}
    </StickyHorizontalScroll>
  );
}

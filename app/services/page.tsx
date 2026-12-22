import type { Metadata } from "next";
import { services } from "@/data/services";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { ServiceDetail } from "@/components/services/ServiceDetail";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = buildMetadata({
  title: "Software Development Services",
  description:
    "Website development services, custom web application development, e-commerce development, backend and API development, business software solutions, frontend development and database design.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }])} />
      <PageHero
        eyebrow="SERVICES"
        title="Technology Solutions Designed Around Your Business"
        description="From frontend experiences to complete web platforms, we build software solutions that help businesses move forward."
      />

      {services.map((service, i) => (
        <ServiceDetail key={service.slug} service={service} reverse={i % 2 === 1} tone={i % 2 === 0 ? "white" : "surface"} />
      ))}

      <SkillsSection tone={services.length % 2 === 0 ? "white" : "surface"} />

      <FinalCTA
        title="Let's Discuss Your Development Requirements."
        description="Tell us what you want to build and we will help you work out the right approach."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "View Our Work", href: "/work" }}
      />
    </>
  );
}

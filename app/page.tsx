import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site-config";
import { HeroSection } from "@/components/sections/HeroSection";
import { TechnologySection } from "@/components/sections/TechnologySection";
import { StatsBand } from "@/components/sections/StatsBand";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { DevelopmentProcess } from "@/components/sections/DevelopmentProcess";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { AboutSection } from "@/components/sections/AboutSection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  ...buildMetadata({
    title: siteConfig.seo.defaultTitle,
    absoluteTitle: true,
    description:
      siteConfig.seo.defaultDescription,
    path: "/",
  }),
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechnologySection />
      <StatsBand />
      <ServicesSection />
      <FeaturedProjects />
      <WhyChooseUs />
      <DevelopmentProcess />
      <SkillsSection />
      <AboutSection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}

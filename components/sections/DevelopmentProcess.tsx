import { developmentProcess } from "@/data/home";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ScrollSteps } from "@/components/ui/ScrollSteps";

/** Five numbered steps on a scroll-filled line: horizontal on desktop, vertical on mobile. */
export function DevelopmentProcess() {
  return (
    <Section labelledBy="process-heading">
      <SectionHeading id="process-heading" eyebrow={developmentProcess.eyebrow} title={developmentProcess.heading} />
      <ScrollSteps className="mt-16" steps={developmentProcess.steps} />
    </Section>
  );
}

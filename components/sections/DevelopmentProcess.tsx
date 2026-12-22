import { developmentProcess } from "@/data/home";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/** Horizontal timeline on desktop, vertical on mobile. */
export function DevelopmentProcess() {
  const steps = developmentProcess.steps;
  return (
    <Section labelledBy="process-heading">
      <SectionHeading id="process-heading" eyebrow={developmentProcess.eyebrow} title={developmentProcess.heading} />
      <ol className="mt-16 grid gap-10 lg:grid-cols-5 lg:gap-6">
        {steps.map((step, i) => {
          const last = i === steps.length - 1;
          return (
            <Reveal as="li" key={step.title} direction="up" delay={i * 130} className="relative flex gap-5 lg:block lg:text-center">
              {/* connector: vertical on mobile, horizontal on desktop */}
              {!last && (
                <span
                  aria-hidden="true"
                  className="absolute left-6 top-14 h-[calc(100%-1rem)] w-px bg-gradient-to-b from-brand/40 to-brand/10 lg:left-[calc(50%+2rem)] lg:top-6 lg:h-px lg:w-[calc(100%-4rem+1.5rem)] lg:bg-gradient-to-r"
                />
              )}
              <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-accent text-lg font-bold text-white shadow-lg shadow-brand/25 lg:mx-auto">
                {i + 1}
              </span>
              <div className="pb-2 lg:mt-6">
                <h3 className="text-lg font-semibold text-ink">{step.title}</h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{step.text}</p>
              </div>
            </Reveal>
          );
        })}
      </ol>
    </Section>
  );
}

import { Plus } from "lucide-react";
import { faqs } from "@/data/faqs";
import { faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";

/**
 * Accordion built on native <details>/<summary>: keyboard accessible, works on every
 * device and needs zero JavaScript. `name` makes it exclusive (one open at a time).
 */
export function FAQSection() {
  return (
    <Section labelledBy="faq-heading">
      <JsonLd data={faqJsonLd(faqs)} />
      <SectionHeading id="faq-heading" eyebrow="COMMON QUESTIONS" title="Questions Before We Get Started?" />
      <div className="mx-auto mt-12 max-w-3xl space-y-4">
        {faqs.map((f, i) => (
          <Reveal key={f.question} direction="up" delay={i * 80}>
          <details name="faq" open={i === 0} className="group rounded-2xl border border-line bg-white shadow-card transition-colors open:border-brand/30">
            <summary className="flex cursor-pointer items-center justify-between gap-4 rounded-2xl px-5 py-5 text-left text-base font-semibold text-ink sm:px-7 sm:text-lg">
              {f.question}
              <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-brand transition-transform duration-200 group-open:rotate-45">
                <Plus className="size-4" aria-hidden="true" />
              </span>
            </summary>
            <p className="px-5 pb-6 leading-relaxed text-muted sm:px-7">{f.answer}</p>
          </details>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

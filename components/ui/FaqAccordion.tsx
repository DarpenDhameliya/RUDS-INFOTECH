import { Plus } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";

/** Native <details> accordion (keyboard accessible, no JavaScript). Pass a unique `group` per page. */
export function FaqAccordion({ items, group = "faq" }: { items: Array<{ question: string; answer: string }>; group?: string }) {
  return (
    <div className="mx-auto max-w-3xl space-y-4">
      {items.map((f, i) => (
        <Reveal key={f.question} direction="up" delay={i * 80}>
          <details name={group} open={i === 0} className="group rounded-2xl border border-line bg-card shadow-card transition-colors open:border-brand/30">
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
  );
}

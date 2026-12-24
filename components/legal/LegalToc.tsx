"use client";

import { useEffect, useState } from "react";
import { ListTree } from "lucide-react";
import { cn } from "@/lib/utils";

type Item = { id: string; title: string };

/**
 * Table of contents. Desktop: sticky card that highlights the section being read.
 * Mobile: a collapsible "On this page" list. Links are plain anchors, so they work without JavaScript.
 */
export function LegalToc({ items }: { items: Item[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const els = items.map((i) => document.getElementById(i.id)).filter((e): e is HTMLElement => !!e);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [items]);

  const list = (
    <ol className="space-y-1">
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "location" : undefined}
            className={cn(
              "flex gap-3 rounded-xl px-3 py-2 text-sm leading-snug transition-colors",
              active === item.id ? "bg-brand/10 font-semibold text-brand" : "text-muted hover:bg-ink/[0.05] hover:text-ink",
            )}
          >
            <span className="w-5 shrink-0 tabular-nums opacity-70">{i + 1}.</span>
            <span>{item.title}</span>
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <details className="group rounded-2xl border border-line bg-card shadow-card lg:hidden">
        <summary className="flex cursor-pointer items-center gap-3 rounded-2xl px-5 py-4 text-sm font-semibold text-ink">
          <ListTree className="size-5 text-brand" aria-hidden="true" />
          Table of contents
        </summary>
        <nav aria-label="Table of contents" className="border-t border-line p-3">{list}</nav>
      </details>

      <nav aria-label="Table of contents" className="sticky top-28 hidden max-h-[calc(100vh-8rem)] overflow-y-auto rounded-3xl border border-line bg-card p-4 shadow-card lg:block">
        <p className="px-3 pb-2 pt-1 text-xs font-semibold tracking-[0.2em] text-brand">ON THIS PAGE</p>
        {list}
      </nav>
    </>
  );
}

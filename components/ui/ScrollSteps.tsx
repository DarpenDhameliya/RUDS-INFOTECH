"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

const cols: Record<number, string> = { 2: "lg:grid-cols-2", 3: "lg:grid-cols-3", 4: "lg:grid-cols-4", 5: "lg:grid-cols-5", 6: "lg:grid-cols-6" };

export type Step = { title: string; text: string; icon?: string };

/**
 * Steps joined by a line that fills as the visitor scrolls (layout inspired by nugget.com).
 * Each circle lights up when the line reaches it and the current one grows.
 * Desktop: one row with a horizontal line. Mobile: a vertical list with a vertical line.
 * Reduced-motion visitors see every step lit and no scroll animation.
 */
export function ScrollSteps({ steps, className }: { steps: Step[]; className?: string }) {
  const wrap = useRef<HTMLOListElement>(null);
  const fill = useRef<HTMLDivElement>(null);
  const [lit, setLit] = useState(0); // how many steps are lit
  const n = steps.length;

  useEffect(() => {
    const el = wrap.current;
    const bar = fill.current;
    if (!el || !bar) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.78 - r.top) / Math.max(r.height * 0.9, vh * 0.45)));
      bar.style.setProperty("--p", p.toFixed(3));
      const count = p <= 0.001 ? 0 : Math.min(n, Math.floor(p * (n - 1) + 0.02) + 1);
      setLit((prev) => (prev === count ? prev : count));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update); };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [n]);

  return (
    <ol
      ref={wrap}
      className={cn("relative grid gap-12 lg:gap-8", cols[n] ?? "lg:grid-cols-4", className)}
      style={{ ["--half" as string]: `${50 / n}%` }}
    >

      {/* track + scroll-filled line */}
      <div aria-hidden="true" className="absolute bottom-8 left-8 top-8 w-px bg-line lg:bottom-auto lg:left-[var(--half)] lg:right-[var(--half)] lg:top-8 lg:h-px lg:w-auto">
        <div
          ref={fill}
          className="h-full w-full origin-top bg-brand [transform:scaleY(var(--p,0))] lg:origin-left lg:[transform:scaleX(var(--p,0))]"
        />
      </div>

      {steps.map((s, i) => {
        const active = i < lit;
        const current = i === lit - 1;
        return (
          <Reveal as="li" key={s.title} direction="up" delay={i * 90} className="relative flex gap-5 lg:block lg:text-center">
            <span
              className={cn(
                "relative z-10 flex size-16 shrink-0 items-center justify-center rounded-full border transition-all duration-500 lg:mx-auto",
                active ? "border-transparent bg-brand-solid text-on-brand shadow-lg shadow-brand-solid/35" : "border-line bg-surface text-muted",
                current && "scale-110 lg:scale-125",
              )}
            >
              {s.icon ? <Icon name={s.icon} className="size-6" /> : <span className="text-xl font-semibold">{i + 1}</span>}
            </span>
            <div className="lg:mt-8">
              <h3 className={cn("text-lg font-semibold transition-colors duration-500 sm:text-xl", active ? "text-ink" : "text-muted")}>{s.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted lg:mx-auto lg:max-w-xs">{s.text}</p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}

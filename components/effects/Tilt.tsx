"use client";

import { useRef, type ReactNode } from "react";
import { canUsePointerEffects } from "@/components/effects/useFinePointer";
import { cn } from "@/lib/utils";

/**
 * 3D tilt toward the mouse plus a light "spotlight" that follows it.
 * Wrap a card: <Tilt className="h-full rounded-3xl"><Card /></Tilt>. No effect on touch / reduced motion.
 */
export function Tilt({ children, className, max = 6, glow = true }: { children: ReactNode; className?: string; max?: number; glow?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const active = useRef<boolean | null>(null);

  const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (active.current === null) active.current = canUsePointerEffects();
    const el = ref.current;
    if (!active.current || !el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.setProperty("--tilt-x", `${((0.5 - py) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--tilt-y", `${((px - 0.5) * max * 2).toFixed(2)}deg`);
    el.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.setProperty("--tilt-x", "0deg");
    el.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <div ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} data-tilt={glow ? "glow" : ""} className={cn("tilt", className)}>
      {children}
    </div>
  );
}

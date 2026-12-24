"use client";

import { useRef, type ReactNode } from "react";
import { canUsePointerEffects } from "@/components/effects/useFinePointer";
import { cn } from "@/lib/utils";

/** Pulls its content slightly toward the mouse, like a magnet. Wrap call-to-action buttons. */
export function Magnetic({ children, className, strength = 0.3 }: { children: ReactNode; className?: string; strength?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const active = useRef<boolean | null>(null);

  const onMove = (e: React.PointerEvent<HTMLSpanElement>) => {
    if (e.pointerType !== "mouse") return;
    if (active.current === null) active.current = canUsePointerEffects();
    const el = ref.current;
    if (!active.current || !el) return;
    const r = el.getBoundingClientRect();
    const dx = (e.clientX - (r.left + r.width / 2)) * strength;
    const dy = (e.clientY - (r.top + r.height / 2)) * strength;
    el.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
  };
  const onLeave = () => { if (ref.current) ref.current.style.transform = ""; };

  return (
    <span ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} className={cn("inline-block transition-transform duration-300 ease-out", className)}>
      {children}
    </span>
  );
}

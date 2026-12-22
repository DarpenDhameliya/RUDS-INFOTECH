"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type HTMLAttributes, type ReactNode } from "react";

export type RevealDirection = "up" | "down" | "left" | "right" | "zoom" | "fade";

type Props = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  /** Element to render (use "li" inside lists, "aside" for sticky sidebars, etc.). */
  as?: ElementType;
  /** Where the element animates in from: "left" slides left → right, "up" slides bottom → top. */
  direction?: RevealDirection;
  /** Delay in ms, handy for staggering siblings: delay={index * 100}. */
  delay?: number;
  children?: ReactNode;
};

/**
 * Scroll-reveal wrapper. The element fades/slides in once, the first time it scrolls into view.
 * The styles live in app/globals.css ([data-reveal]) and only apply when JavaScript is on and
 * the visitor has not asked for reduced motion, so content is never hidden for anyone else.
 */
export function Reveal({ as, direction = "up", delay = 0, style, children, ...rest }: Props) {
  const Tag: ElementType = as ?? "div";
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          io.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-reveal={direction}
      data-visible={visible ? "" : undefined}
      style={{ ...style, "--rd": `${delay}ms` } as CSSProperties}
      {...rest}
    >
      {children}
    </Tag>
  );
}

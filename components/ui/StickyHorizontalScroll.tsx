"use client";

import { Children, useEffect, useRef, useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/utils";

/**
 * Scroll-driven horizontal gallery.
 * On large screens the section pins to the viewport while the page is scrolled: the cards glide
 * sideways as the visitor keeps scrolling down, and normal scrolling resumes after the last card.
 * On phones, short screens and for reduced-motion visitors it falls back to a plain swipeable row.
 */
export function StickyHorizontalScroll({
  header,
  children,
  id,
  labelledBy,
  className,
}: {
  header: ReactNode;
  children: ReactNode;
  id?: string;
  labelledBy?: string;
  className?: string;
}) {
  const outer = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (min-height: 740px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const o = outer.current;
    const t = track.current;
    if (!o || !t) return;
    if (!pinned) {
      o.style.height = "";
      t.style.transform = "";
      return;
    }
    let dist = 0;
    let raf = 0;

    const render = () => {
      raf = 0;
      const p = dist > 0 ? Math.min(1, Math.max(0, -o.getBoundingClientRect().top / dist)) : 0;
      t.style.transform = `translate3d(${(-p * dist).toFixed(1)}px, 0, 0)`;
    };
    const measure = () => {
      dist = Math.max(0, t.scrollWidth - t.clientWidth);
      o.style.height = `${dist + window.innerHeight}px`; // extra scroll length = sideways travel
      render();
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(render); };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      if (raf) cancelAnimationFrame(raf);
      o.style.height = "";
      t.style.transform = "";
    };
  }, [pinned]);

  return (
    <section ref={outer} id={id} aria-labelledby={labelledBy} className={cn("relative border-y border-line/60 bg-surface", className)}>
      <div className={cn(pinned ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-16" : "py-20 sm:py-24")}>
        <Container>{header}</Container>
        <ul
          ref={track}
          className={cn(
            "mt-10 flex w-full gap-6 px-5 sm:px-8",
            pinned
              ? "will-change-transform lg:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
              : "snap-x snap-mandatory overflow-x-auto pb-6 pt-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
          )}
        >
          {Children.map(children, (child) => (
            <li
              className={cn(
                "flex shrink-0",
                pinned ? "w-[min(34rem,calc((100vw-10rem)/2))]" : "w-[86%] snap-start sm:w-[calc(50%-0.75rem)]",
              )}
            >
              {child}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

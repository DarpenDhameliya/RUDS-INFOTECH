import { hero } from "@/data/home";
import { cn } from "@/lib/utils";

/**
 * Layered hero composition built from CSS (laptop dashboard + API code panel + floating tags).
 * Pure markup — no image requests, so it never delays rendering.
 * REPLACE LATER: swap this component's contents for a <Image> if you prefer a real render.
 */
const bars = [38, 62, 48, 80, 58, 92, 70];

const tagPositions = [
  "left-0 top-[8%] animate-float",
  "right-[2%] top-[2%] animate-float-slow",
  "left-[4%] bottom-[10%] animate-float-slow",
  "right-0 bottom-[34%] animate-float",
];

export function HeroVisual() {
  return (
    <div className="relative mx-auto aspect-[5/4] w-full max-w-[600px]" role="img" aria-label="Illustration of a web dashboard on a laptop and an API code panel">
      <div aria-hidden="true" className="absolute inset-[6%] rounded-full bg-gradient-to-br from-brand/25 via-accent/15 to-transparent blur-3xl" />
      <div aria-hidden="true" className="absolute right-[6%] top-[14%] size-24 rounded-3xl border border-brand/20 bg-brand/5 rotate-12" />
      <div aria-hidden="true" className="absolute bottom-[14%] left-[14%] size-16 rounded-full border border-accent/25" />

      {/* Laptop */}
      <div aria-hidden="true" className="absolute left-[4%] top-[12%] w-[80%]">
        <div className="rounded-2xl border border-slate-300 bg-slate-800 p-[2.2%] shadow-2xl shadow-brand/20">
          <div className="flex aspect-[16/10] overflow-hidden rounded-lg bg-white">
            <div className="hidden w-[18%] flex-col gap-2 border-r border-line bg-surface p-2 sm:flex">
              <div className="h-2 w-3/4 rounded bg-brand/70" />
              {[...Array(5)].map((_, i) => <div key={i} className="h-1.5 rounded bg-slate-200" />)}
            </div>
            <div className="flex-1 p-3">
              <div className="flex items-center justify-between">
                <div className="h-2 w-1/4 rounded bg-slate-300" />
                <div className="size-3 rounded-full bg-brand/60" />
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {["bg-brand/15", "bg-accent/15", "bg-emerald-100"].map((c, i) => (
                  <div key={i} className={cn("rounded-md p-2", c)}>
                    <div className="h-1.5 w-1/2 rounded bg-slate-400/50" />
                    <div className="mt-2 h-3 w-3/4 rounded bg-slate-700/70" />
                  </div>
                ))}
              </div>
              <div className="mt-3 flex h-[42%] items-end gap-1.5 rounded-md border border-line p-2">
                {bars.map((h, i) => (
                  <div key={i} style={{ height: `${h}%` }} className="flex-1 rounded-t bg-gradient-to-t from-brand to-accent/80" />
                ))}
              </div>
            </div>
          </div>
        </div>
        <div className="mx-auto h-2.5 w-[108%] -translate-x-[4%] rounded-b-2xl bg-gradient-to-b from-slate-300 to-slate-400" />
      </div>

      {/* API / code panel */}
      <div aria-hidden="true" className="absolute bottom-[2%] right-[4%] w-[40%] animate-float-slow">
        <div className="rounded-2xl border border-slate-700 bg-slate-900 p-[6%] shadow-2xl shadow-brand/30">
          <div className="flex gap-1.5">
            <span className="size-2 rounded-full bg-red-400" />
            <span className="size-2 rounded-full bg-amber-400" />
            <span className="size-2 rounded-full bg-emerald-400" />
          </div>
          <div className="mt-[8%] space-y-[7%]">
            <div className="h-1.5 w-1/3 rounded bg-emerald-400/80" />
            <div className="h-1.5 w-3/4 rounded bg-slate-600" />
            <div className="ml-[8%] h-1.5 w-1/2 rounded bg-indigo-400/80" />
            <div className="ml-[8%] h-1.5 w-2/3 rounded bg-slate-600" />
            <div className="h-1.5 w-1/4 rounded bg-emerald-400/80" />
          </div>
        </div>
      </div>

      {/* Floating technology tags */}
      {hero.floatingTags.map((tag, i) => (
        <span
          key={tag}
          aria-hidden="true"
          className={cn(
            "absolute rounded-full border border-line bg-white/95 px-3 py-1.5 text-xs font-semibold text-ink shadow-card backdrop-blur sm:px-4 sm:text-sm",
            tagPositions[i % tagPositions.length],
          )}
        >
          <span className="mr-1.5 inline-block size-2 rounded-full bg-gradient-to-br from-brand to-accent" />
          {tag}
        </span>
      ))}
    </div>
  );
}

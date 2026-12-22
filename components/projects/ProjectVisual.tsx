import Image from "next/image";
import { Eye,FileText, Gamepad2, Gauge, GraduationCap, Home, Puzzle, Settings, Wrench, Zap } from "lucide-react";
import type { Project, MockupKind } from "@/data/projects";
import { cn } from "@/lib/utils";

/**
 * Illustrative CSS mockups. They contain NO real data — only abstract bars, tiles and icons —
 * and are always labelled as illustrative. When an approved screenshot is added to a project
 * (`thumbnail` / `gallery`), the page components use that image instead.
 */

const stage: Record<MockupKind, string> = {
  portal: "from-indigo-100 via-white to-blue-100",
  analytics: "from-violet-100 via-white to-indigo-100",
  extension: "from-sky-100 via-white to-indigo-100",
  industrial: "from-amber-100 via-orange-50 to-slate-200",
  corporate: "from-blue-100 via-white to-slate-100",
  exam: "from-emerald-100 via-white to-teal-100",
  property: "from-sky-100 via-white to-teal-100",
  gaming: "from-fuchsia-200 via-violet-100 to-indigo-200",
  admin: "from-slate-200 via-white to-slate-100",
};

export const mockupLabels: Record<MockupKind, string> = {
  portal: "Customer portal layout",
  analytics: "Analytics dashboard layout",
  extension: "Browser extension layout",
  industrial: "Industrial services website layout",
  corporate: "Corporate website layout",
  exam: "Examination platform layout",
  property: "Property management dashboard layout",
  gaming: "Gaming website layout",
  admin: "Admin panel layout",
};

const Bar = ({ w = "w-full", className }: { w?: string; className?: string }) => (
  <div className={cn("h-1.5 rounded-full bg-slate-200", w, className)} />
);

function Frame({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <div className={cn("w-[84%] overflow-hidden rounded-xl border shadow-2xl shadow-slate-900/15", dark ? "border-slate-700 bg-slate-900" : "border-slate-200 bg-white")}>
      <div className={cn("flex items-center gap-1.5 border-b px-3 py-2", dark ? "border-slate-700 bg-slate-800" : "border-slate-200 bg-slate-50")}>
        <span className="size-2 rounded-full bg-red-300" />
        <span className="size-2 rounded-full bg-amber-300" />
        <span className="size-2 rounded-full bg-emerald-300" />
        <span className={cn("ml-3 h-2 w-1/3 rounded-full", dark ? "bg-slate-700" : "bg-slate-200")} />
      </div>
      <div className="aspect-[16/9.5]">{children}</div>
    </div>
  );
}

function AppShell({ accent, children }: { accent: string; children: React.ReactNode }) {
  return (
    <div className="flex h-full">
      <div className="flex w-[16%] flex-col gap-2 border-r border-slate-100 bg-slate-50 p-2.5">
        <div className={cn("h-2.5 w-3/4 rounded", accent)} />
        {[...Array(5)].map((_, i) => <Bar key={i} className={i === 0 ? "bg-slate-300" : ""} />)}
      </div>
      <div className="flex-1 p-3">{children}</div>
    </div>
  );
}

function Tiles({ tones }: { tones: string[] }) {
  return (
    <div className="grid grid-cols-3 gap-2">
      {tones.map((t, i) => (
        <div key={i} className={cn("rounded-md p-2", t)}>
          <Bar w="w-1/2" className="bg-slate-400/40" />
          <div className="mt-2 h-3 w-2/3 rounded bg-slate-700/60" />
        </div>
      ))}
    </div>
  );
}

function Chart({ accent }: { accent: string }) {
  return (
    <div className="flex h-full items-end gap-1.5 rounded-md border border-slate-100 p-2">
      {[35, 55, 45, 75, 60, 90, 68, 82].map((h, i) => (
        <div key={i} style={{ height: `${h}%` }} className={cn("flex-1 rounded-t", accent)} />
      ))}
    </div>
  );
}

function Visual({ kind }: { kind: MockupKind }) {
  switch (kind) {
    case "portal":
      return (
        <Frame>
          <AppShell accent="bg-indigo-500">
            <Tiles tones={["bg-indigo-50", "bg-blue-50", "bg-emerald-50"]} />
            <div className="mt-3 space-y-2">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="flex items-center gap-2 rounded-md border border-slate-100 p-1.5">
                  <div className="size-5 rounded bg-indigo-100" />
                  <Bar w="w-1/2" />
                  <div className={cn("ml-auto h-3 w-8 rounded-full", ["bg-emerald-200", "bg-amber-200", "bg-indigo-200", "bg-emerald-200"][i])} />
                </div>
              ))}
            </div>
          </AppShell>
        </Frame>
      );
    case "analytics":
      return (
        <Frame>
          <AppShell accent="bg-violet-500">
            <div className="grid h-full grid-cols-[1.6fr_1fr] gap-2">
              <div className="flex flex-col gap-2">
                <Tiles tones={["bg-violet-50", "bg-indigo-50", "bg-sky-50"]} />
                <div className="min-h-0 flex-1"><Chart accent="bg-gradient-to-t from-violet-500 to-indigo-400" /></div>
              </div>
              <div className="flex flex-col items-center gap-2 rounded-md border border-slate-100 p-2">
                <div className="size-[60%] rounded-full" style={{ background: "conic-gradient(#8b5cf6 0 42%, #6366f1 42% 70%, #38bdf8 70% 100%)", mask: "radial-gradient(circle, transparent 52%, #000 53%)", WebkitMask: "radial-gradient(circle, transparent 52%, #000 53%)" }} />
                {[...Array(3)].map((_, i) => <Bar key={i} w={["w-full", "w-4/5", "w-3/5"][i]} />)}
              </div>
            </div>
          </AppShell>
        </Frame>
      );
    case "extension":
      return (
        <Frame>
          <div className="relative flex h-full gap-3 p-3">
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/3 rounded bg-slate-300" />
              <div className="grid grid-cols-3 gap-2">{[...Array(3)].map((_, i) => <div key={i} className="aspect-square rounded-md bg-slate-100" />)}</div>
              {[...Array(3)].map((_, i) => <Bar key={i} w={["w-full", "w-5/6", "w-2/3"][i]} />)}
            </div>
            <div className="absolute right-2 top-2 flex size-5 items-center justify-center rounded bg-indigo-500 text-white"><Puzzle className="size-3" aria-hidden="true" /></div>
            <div className="mt-7 w-[38%] rounded-lg border border-indigo-200 bg-white p-2.5 shadow-xl shadow-indigo-500/20">
              <div className="h-2.5 w-1/2 rounded bg-indigo-400" />
              <div className="mt-2 space-y-1.5"><Bar /><Bar w="w-4/5" /></div>
              <div className="mt-3 h-5 rounded-md bg-gradient-to-r from-indigo-500 to-blue-500" />
              <div className="mt-2 h-5 rounded-md border border-slate-200" />
            </div>
          </div>
        </Frame>
      );
    case "industrial":
      return (
        <Frame>
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 bg-slate-800 px-3 py-1.5"><Zap className="size-3 text-amber-400" aria-hidden="true" />{[...Array(4)].map((_, i) => <div key={i} className="h-1 w-6 rounded bg-slate-500" />)}</div>
            <div className="flex flex-1 items-center gap-3 bg-gradient-to-br from-slate-800 to-slate-700 px-4">
              <div className="flex-1 space-y-2"><div className="h-2.5 w-3/4 rounded bg-white/80" /><div className="h-1.5 w-1/2 rounded bg-white/40" /><div className="h-4 w-1/3 rounded bg-amber-400" /></div>
              <div className="flex size-[38%] items-center justify-center rounded-full border-4 border-amber-400/70 text-amber-300"><Gauge className="size-[50%]" aria-hidden="true" /></div>
            </div>
            <div className="grid grid-cols-4 gap-2 bg-white p-2.5">
              {[Zap, Wrench, Gauge, Settings].map((I, i) => (
                <div key={i} className="rounded-md border border-slate-100 p-1.5"><I className="size-3.5 text-amber-600" aria-hidden="true" /><Bar className="mt-1.5" /></div>
              ))}
            </div>
          </div>
        </Frame>
      );
    case "corporate":
      return (
        <Frame>
          <div className="flex h-full flex-col">
            <div className="flex items-center gap-2 border-b border-slate-100 px-3 py-1.5"><div className="size-3 rounded bg-blue-600" />{[...Array(4)].map((_, i) => <Bar key={i} w="w-6" className="ml-1" />)}</div>
            <div className="flex flex-1 items-center gap-3 bg-gradient-to-br from-blue-50 to-white px-4">
              <div className="flex-1 space-y-2"><div className="h-2.5 w-4/5 rounded bg-slate-700/70" /><Bar w="w-3/5" /><div className="h-4 w-1/3 rounded bg-blue-600" /></div>
              <div className="aspect-[4/3] w-[36%] rounded-lg bg-gradient-to-br from-blue-500 to-indigo-500" />
            </div>
            <div className="grid grid-cols-3 gap-2 p-2.5">{[...Array(3)].map((_, i) => <div key={i} className="rounded-md border border-slate-100 p-2"><div className="size-4 rounded bg-blue-100" /><Bar className="mt-2" /></div>)}</div>
          </div>
        </Frame>
      );
    case "exam":
      return (
        <Frame>
          <div className="flex h-full gap-2 p-3">
            <div className="flex-1 space-y-2">
              <div className="flex items-center justify-between"><GraduationCap className="size-4 text-emerald-600" aria-hidden="true" /><div className="h-3.5 w-12 rounded-full bg-emerald-100" /></div>
              <div className="space-y-1.5 rounded-md bg-slate-50 p-2"><Bar /><Bar w="w-4/5" /></div>
              {[...Array(4)].map((_, i) => (
                <div key={i} className={cn("flex items-center gap-2 rounded-md border p-1.5", i === 1 ? "border-emerald-300 bg-emerald-50" : "border-slate-100")}>
                  <div className={cn("size-3 rounded-full border", i === 1 ? "border-emerald-500 bg-emerald-500" : "border-slate-300")} /><Bar w="w-2/3" />
                </div>
              ))}
            </div>
            <div className="grid h-fit w-[28%] grid-cols-4 gap-1 rounded-md border border-slate-100 p-1.5">
              {[...Array(16)].map((_, i) => <div key={i} className={cn("aspect-square rounded-sm", i < 5 ? "bg-emerald-300" : i === 5 ? "bg-amber-300" : "bg-slate-100")} />)}
            </div>
          </div>
        </Frame>
      );
    case "property":
      return (
        <Frame>
          <AppShell accent="bg-teal-500">
            <div className="grid h-full grid-cols-2 gap-2">
              <div className="rounded-md border border-slate-100 p-2">
                <div className="flex aspect-[16/9] items-center justify-center rounded bg-gradient-to-br from-sky-100 to-teal-100 text-teal-600"><Home className="size-5" aria-hidden="true" /></div>
                <div className="mt-2 space-y-1.5"><Bar /><Bar w="w-2/3" /></div>
              </div>
              <div className="space-y-2">
                {[...Array(3)].map((_, i) => (
                  <div key={i} className="flex items-center gap-2 rounded-md border border-slate-100 p-1.5"><FileText className="size-3.5 text-sky-500" aria-hidden="true" /><Bar w="w-2/3" /></div>
                ))}
                <div className="rounded-md bg-teal-50 p-2"><Bar w="w-1/2" className="bg-teal-200" /><div className="mt-1.5 h-3 w-1/3 rounded bg-teal-400/70" /></div>
              </div>
            </div>
          </AppShell>
        </Frame>
      );
    case "gaming":
      return (
        <Frame dark>
          <div className="flex h-full flex-col gap-2 bg-gradient-to-br from-slate-900 to-violet-950 p-3">
            <div className="flex items-center gap-2"><Gamepad2 className="size-4 text-fuchsia-400" aria-hidden="true" />{[...Array(3)].map((_, i) => <div key={i} className="h-1 w-6 rounded bg-slate-600" />)}</div>
            <div className="h-[34%] rounded-lg bg-gradient-to-r from-fuchsia-600 to-violet-600" />
            <div className="grid flex-1 grid-cols-4 gap-2">
              {["from-pink-500 to-orange-400", "from-cyan-400 to-blue-500", "from-lime-400 to-emerald-500", "from-violet-500 to-fuchsia-500", "from-amber-400 to-red-500", "from-sky-400 to-indigo-500", "from-teal-400 to-cyan-500", "from-rose-400 to-purple-500"].map((g, i) => (
                <div key={i} className={cn("rounded-md bg-gradient-to-br", g)} />
              ))}
            </div>
          </div>
        </Frame>
      );
    case "admin":
      return (
        <Frame>
          <AppShell accent="bg-slate-700">
            <div className="flex items-center justify-between"><div className="h-2.5 w-1/4 rounded bg-slate-300" /><div className="h-4 w-12 rounded bg-slate-700" /></div>
            <div className="mt-3 space-y-1.5">
              {[...Array(5)].map((_, i) => (
                <div key={i} className="flex items-center gap-2 rounded border border-slate-100 p-1.5">
                  <div className="size-4 rounded bg-slate-200" /><Bar w="w-1/3" /><Bar w="w-1/5" className="ml-auto" />
                  <div className={cn("h-2.5 w-5 rounded-full", i % 2 ? "bg-slate-300" : "bg-emerald-400")} />
                  <Eye className="size-3 text-slate-400" aria-hidden="true" />
                </div>
              ))}
            </div>
          </AppShell>
        </Frame>
      );
  }
}

export function ProjectVisual({
  kind,
  className,
  showLabel = true,
}: {
  kind: MockupKind;
  className?: string;
  showLabel?: boolean;
}) {
  return (
    <div
      role="img"
      aria-label={`Illustrative mockup: ${mockupLabels[kind]} (not an actual screenshot)`}
      className={cn("relative flex aspect-[16/10] items-center justify-center overflow-hidden bg-gradient-to-br", stage[kind], className)}
    >
      <Visual kind={kind} />
      {showLabel && (
        <span className="absolute bottom-3 left-3 rounded-full bg-white/85 px-2.5 py-1 text-[0.65rem] font-medium text-slate-600 shadow-sm backdrop-blur">
          Illustrative mockup
        </span>
      )}
    </div>
  );
}

/** Card thumbnail / hero: real screenshot when provided, otherwise the first illustrative mockup. */
export function ProjectMedia({ project, className, priority, sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" }: { project: Project; className?: string; priority?: boolean; sizes?: string }) {
  if (project.thumbnail) {
    return (
      <div className={cn("relative aspect-[16/10] overflow-hidden bg-surface", className)}>
        <Image src={project.thumbnail.src} alt={project.thumbnail.alt} fill priority={priority} quality={90} sizes={sizes} className="object-cover" />
      </div>
    );
  }
  return <ProjectVisual kind={project.mockups[0]} className={className} />;
}

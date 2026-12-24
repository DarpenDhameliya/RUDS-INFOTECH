import { Lock } from "lucide-react";
import type { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

/** Clear live / private status label used on cards and detail pages. */
export function StatusBadge({ project, className }: { project: Pick<Project, "status" | "statusLabel">; className?: string }) {
  const live = project.status === "live";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold shadow-sm",
        live ? "border-emerald-200 bg-emerald-50 text-emerald-700" : "border-line bg-card text-muted",
        className,
      )}
    >
      {live ? <span className="size-1.5 rounded-full bg-emerald-400" aria-hidden="true" /> : <Lock className="size-3" aria-hidden="true" />}
      {project.statusLabel}
    </span>
  );
}

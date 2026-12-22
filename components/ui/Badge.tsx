import { cn } from "@/lib/utils";

type Tone = "neutral" | "brand" | "demo";

const tones: Record<Tone, string> = {
  neutral: "border-line bg-white text-muted",
  brand: "border-brand/15 bg-brand/5 text-brand",
  demo: "border-amber-200 bg-amber-50 text-amber-800",
};

export function Badge({ tone = "neutral", className, children }: { tone?: Tone; className?: string; children: React.ReactNode }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium", tones[tone], className)}>
      {children}
    </span>
  );
}

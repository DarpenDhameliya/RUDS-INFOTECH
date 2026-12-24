import Link from "next/link";
import { siteConfig } from "@/data/site-config";
import { cn } from "@/lib/utils";

/**
 * Text logo + abstract technology mark (navy, white and a subtle blue accent).
 * The text comes from `logoText` in data/site-config.ts. REPLACE the SVG with a final logo later.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${siteConfig.brandName} — home`} className={cn("inline-flex items-center gap-2.5", className)}>
      <svg viewBox="0 0 32 32" className="size-8 shrink-0" aria-hidden="true">
        <defs><linearGradient id="logo-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style={{ stopColor: "var(--color-accent)" }} /><stop offset="1" style={{ stopColor: "var(--color-brand-solid)" }} /></linearGradient></defs>
        <rect width="32" height="32" rx="9" fill="url(#logo-gold)" />
        {/* abstract "R" built from a vertical bar, a bowl and a diagonal leg */}
        <path d="M10.5 23V9h6a4.5 4.5 0 0 1 0 9h-6M16.5 18l5 5" fill="none" stroke="var(--color-on-brand)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="23" cy="9" r="2.2" fill="var(--color-on-brand)" />
      </svg>
      <span className="whitespace-nowrap text-[0.9rem] font-extrabold tracking-[0.12em] text-ink sm:text-base">{siteConfig.logoText}</span>
    </Link>
  );
}

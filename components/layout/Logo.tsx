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
        <rect width="32" height="32" rx="9" fill="#0B1F4B" />
        {/* abstract "R" built from a vertical bar, a bowl and a diagonal leg */}
        <path d="M10.5 23V9h6a4.5 4.5 0 0 1 0 9h-6M16.5 18l5 5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="23" cy="9" r="2.2" fill="#3B82F6" />
      </svg>
      <span className="whitespace-nowrap text-[0.9rem] font-extrabold tracking-[0.12em] text-navy sm:text-base">{siteConfig.logoText}</span>
    </Link>
  );
}

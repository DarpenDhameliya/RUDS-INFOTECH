import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "light" | "ghost";

const base =
  "group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition duration-200 focus-visible:outline-offset-4 disabled:cursor-not-allowed disabled:opacity-60";

const variants: Record<Variant, string> = {
  primary: "bg-gradient-to-r from-brand-solid to-accent-deep text-on-brand shadow-lg shadow-brand-solid/30 hover:-translate-y-0.5 hover:brightness-110",
  secondary: "border border-line bg-card text-ink hover:-translate-y-0.5 hover:border-brand/40 hover:text-brand",
  light: "bg-gradient-to-r from-brand-solid to-accent-deep text-on-brand shadow-lg shadow-black/20 hover:-translate-y-0.5 hover:brightness-110",
  ghost: "text-brand hover:text-accent",
};

type Common = { variant?: Variant; arrow?: boolean; className?: string; children: React.ReactNode };

export function ButtonLink({ href, variant = "primary", arrow, className, children }: Common & { href: string }) {
  return (
    <Link href={href} className={cn(base, variants[variant], className)}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
    </Link>
  );
}

export function Button({
  variant = "primary",
  arrow,
  className,
  children,
  ...props
}: Common & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">) {
  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
      {arrow && <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />}
    </button>
  );
}

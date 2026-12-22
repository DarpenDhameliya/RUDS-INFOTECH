import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";

type Props = { slug: string; title: string; description: string; icon: string; technologies: string[] };

export function ServiceCard({ slug, title, description, icon, technologies }: Props) {
  return (
    <article className="group relative flex h-full flex-col rounded-3xl border border-line bg-white p-7 shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-lift">
      <div className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand/10 to-accent/10 text-brand transition-colors group-hover:from-brand group-hover:to-accent group-hover:text-white">
        <Icon name={icon} className="size-6" />
      </div>
      <h3 className="mt-6 text-xl font-semibold text-ink">{title}</h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{description}</p>
      <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
        {technologies.map((t) => (
          <li key={t}><Badge tone="brand">{t}</Badge></li>
        ))}
      </ul>
      <Link
        href={`/services#${slug}`}
        className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0 after:rounded-3xl"
      >
        Learn More<span className="sr-only"> about {title}</span>
        <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </Link>
    </article>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import type { ImageAsset } from "@/lib/utils";

type Props = { slug: string; title: string; description: string; icon: string; technologies: string[]; image: ImageAsset };

/** Image-led card: photo on top with an icon chip, then title, short description, tags and link. */
export function ServiceCard({ slug, title, description, icon, technologies, image }: Props) {
  return (
    <article className="group relative flex h-full w-full flex-col overflow-hidden rounded-3xl border border-line bg-card shadow-card transition duration-300 hover:-translate-y-1.5 hover:border-brand/30 hover:shadow-lift">
      <div className="relative h-36 shrink-0 overflow-hidden sm:h-40">
        <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 34rem, 86vw" className="object-cover transition duration-700 group-hover:scale-105" />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-deep/70 via-deep/10 to-transparent" />
        <span className="absolute bottom-3 left-4 flex size-10 items-center justify-center rounded-xl border border-white/20 bg-white/15 text-white backdrop-blur-md">
          <Icon name={icon} className="size-5" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-semibold text-ink sm:text-xl">{title}</h3>
        <p className="mt-2 line-clamp-3 flex-1 text-[0.92rem] leading-relaxed text-muted">{description}</p>
        <ul className="mt-4 flex flex-wrap gap-2" aria-label={`${title} technologies`}>
          {technologies.slice(0, 4).map((t) => (
            <li key={t}><Badge tone="brand">{t}</Badge></li>
          ))}
        </ul>
        <Link
          href={`/services/${slug}`}
          className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand after:absolute after:inset-0 after:rounded-3xl"
        >
          Learn More<span className="sr-only"> about {title}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

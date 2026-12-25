import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { readingMinutes, type BlogPost } from "@/data/blog";

export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

export function BlogCard({ post }: { post: BlogPost }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="group flex h-full flex-col rounded-3xl border border-line bg-card p-6 shadow-card transition duration-300 hover:-translate-y-1.5 hover:shadow-lift sm:p-7">
      <p className="text-xs font-semibold uppercase tracking-wider text-brand">{post.category}</p>
      <h3 className="mt-3 text-balance text-xl font-bold leading-snug text-ink">
        <Link href={href} className="hover:text-brand">{post.title}</Link>
      </h3>
      <p className="mt-3 flex-1 text-[0.95rem] leading-relaxed text-muted">{post.description}</p>
      <div className="mt-6 flex items-center justify-between gap-3 text-sm text-muted">
        <span><time dateTime={post.published}>{formatDate(post.published)}</time> · {readingMinutes(post)} min read</span>
        <Link href={href} className="inline-flex items-center gap-1.5 font-semibold text-brand" aria-label={`Read: ${post.title}`}>
          Read <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
        </Link>
      </div>
    </article>
  );
}

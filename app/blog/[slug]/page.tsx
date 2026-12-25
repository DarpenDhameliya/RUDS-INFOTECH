import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getPost, getRelatedPosts, posts, readingMinutes } from "@/data/blog";
import { services } from "@/data/services";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { siteConfig } from "@/data/site-config";
import { JsonLd } from "@/components/ui/JsonLd";
import { Container, Section } from "@/components/ui/Container";
import { BlogCard, formatDate } from "@/components/blog/BlogCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Post Not Found" };
  return buildMetadata({ title: post.metaTitle ?? post.title, absoluteTitle: true, description: post.description, path: `/blog/${post.slug}`, type: "article" });
}

export default function PostPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
      <PostContent params={params} />
    </Suspense>
  );
}

async function PostContent({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug);
  const linkedServices = services.filter((s) => post.services.includes(s.slug));

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.description,
          datePublished: post.published,
          dateModified: post.updated ?? post.published,
          mainEntityOfPage: absoluteUrl(`/blog/${post.slug}`),
          url: absoluteUrl(`/blog/${post.slug}`),
          image: absoluteUrl(siteConfig.seo.defaultOgImage),
          author: { "@id": absoluteUrl("/#organization") },
          publisher: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ])}
      />

      <article className="pb-16 pt-28 sm:pt-36">
        <Container className="max-w-3xl">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-brand">
            <ArrowLeft className="size-4" aria-hidden="true" /> All articles
          </Link>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-brand">{post.category}</p>
          <h1 className="mt-3 text-balance text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">{post.title}</h1>
          <p className="mt-4 text-lg leading-relaxed text-muted">{post.description}</p>
          <p className="mt-5 text-sm text-muted">
            By {siteConfig.brandName} · <time dateTime={post.published}>{formatDate(post.published)}</time> · {readingMinutes(post)} min read
          </p>

          <div className="mt-10 space-y-5 text-[1.05rem] leading-relaxed text-ink/90">
            {post.body.map((b, i) => {
              if (b.type === "h2") return <h2 key={i} className="!mt-10 text-2xl font-bold tracking-tight text-ink">{b.text}</h2>;
              if (b.type === "ul")
                return (
                  <ul key={i} className="list-disc space-y-2 pl-6 marker:text-brand">
                    {b.items.map((it) => (<li key={it}>{it}</li>))}
                  </ul>
                );
              return <p key={i}>{b.text}</p>;
            })}
          </div>

          {linkedServices.length > 0 && (
            <aside aria-label="Related services" className="mt-12 rounded-3xl border border-line bg-surface p-6 shadow-card">
              <h2 className="text-xs font-semibold tracking-[0.2em] text-brand">RELATED SERVICES</h2>
              <ul className="mt-3 space-y-2">
                {linkedServices.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="font-semibold text-ink hover:text-brand">{s.title} →</Link>
                    <span className="ml-2 text-sm text-muted">{s.summary}</span>
                  </li>
                ))}
              </ul>
            </aside>
          )}
        </Container>
      </article>

      {related.length > 0 && (
        <Section tone="surface" labelledBy="more-heading">
          <h2 id="more-heading" className="text-2xl font-bold tracking-tight">Keep Reading</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (<BlogCard key={p.slug} post={p} />))}
          </div>
        </Section>
      )}

      <FinalCTA
        title="Planning a Project of Your Own?"
        description="Tell us what you want to build and we will help you work out the right approach."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "View Our Work", href: "/work" }}
      />
    </>
  );
}

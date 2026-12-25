import type { Metadata } from "next";
import { sortedPosts } from "@/data/blog";
import { breadcrumbJsonLd, buildMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { BlogCard } from "@/components/blog/BlogCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = buildMetadata({
  title: "Blog: Web Development Guides for Businesses",
  description:
    "Practical guides on website cost, custom software, Next.js, databases, choosing a developer and maintenance from Rud's Infotech.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Blog", path: "/blog" }])} />
      <PageHero
        eyebrow="BLOG"
        title="Practical Guides for Businesses Building Software"
        description="Plain-language answers to the questions we hear most from clients planning a website, web application or business system."
      />
      <Section className="!pt-4 sm:!pt-6">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedPosts().map((post) => (<BlogCard key={post.slug} post={post} />))}
        </div>
      </Section>
      <FinalCTA
        title="Have a Question We Have Not Answered?"
        description="Tell us about your project and we will give you an honest, practical answer."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "Our Services", href: "/services" }}
      />
    </>
  );
}

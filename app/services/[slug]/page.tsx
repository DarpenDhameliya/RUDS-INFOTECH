import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { servicePages } from "@/data/service-pages";
import { getProject } from "@/data/projects";
import { getPostsForService } from "@/data/blog";
import { absoluteUrl, breadcrumbJsonLd, buildMetadata, faqJsonLd } from "@/lib/seo";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { Icon } from "@/components/ui/Icon";
import { FaqAccordion } from "@/components/ui/FaqAccordion";
import { ProjectGrid } from "@/components/projects/ProjectGrid";
import { BlogCard } from "@/components/blog/BlogCard";
import { FinalCTA } from "@/components/sections/FinalCTA";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = servicePages[slug];
  if (!page) return { title: "Service Not Found" };
  return buildMetadata({
    title: page.metaTitle,
    description: page.metaDescription,
    path: `/services/${slug}`,
  });
}

export default function ServicePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-screen" aria-hidden="true" />}>
      <ServiceContent params={params} />
    </Suspense>
  );
}

async function ServiceContent({ params }: Props) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  const page = servicePages[slug];
  if (!service || !page) notFound();

  const related = page.relatedProjects.map((s) => getProject(s)).filter((p): p is NonNullable<typeof p> => !!p);
  const posts = getPostsForService(slug).slice(0, 3);
  const others = services.filter((s) => s.slug !== slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          description: page.metaDescription,
          url: absoluteUrl(`/services/${slug}`),
          serviceType: service.title,
          provider: { "@id": absoluteUrl("/#organization") },
          areaServed: ["India", "United States", "United Kingdom", "Canada", "Australia"],
        }}
      />
      <JsonLd data={faqJsonLd(page.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${slug}` },
        ])}
      />

      <PageHero eyebrow="SERVICE" title={service.title} description={service.summary} />

      {/* Introduction */}
      <Section labelledBy="overview-heading" className="!pt-8 sm:!pt-10">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_1fr] lg:gap-20">
          <Reveal direction="left">
            <h2 id="overview-heading" className="text-3xl font-bold tracking-tight">What this service covers</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted sm:text-lg">
              {page.intro.map((p) => (<p key={p}>{p}</p>))}
              <p>{service.description}</p>
            </div>
          </Reveal>
          <Reveal as="aside" direction="right" delay={150} aria-label="At a glance" className="h-fit rounded-3xl border border-line bg-surface p-7 shadow-card lg:sticky lg:top-28">
            <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-solid to-accent-deep text-on-brand shadow-lg shadow-brand/25">
              <Icon name={service.icon} className="size-6" />
            </span>
            <h3 className="mt-5 text-xs font-semibold tracking-[0.2em] text-brand">{page.whoFor.title.toUpperCase()}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{page.whoFor.text}</p>
            <h3 className="mt-6 text-xs font-semibold tracking-[0.2em] text-brand">TECHNOLOGIES</h3>
            <ul className="mt-3 flex flex-wrap gap-2" aria-label={`${service.title} technologies`}>
              {service.technologies.map((t) => (<li key={t}><Badge tone="brand">{t}</Badge></li>))}
            </ul>
          </Reveal>
        </div>
      </Section>

      {/* Deliverables */}
      <Section tone="surface" labelledBy="deliver-heading">
        <SectionHeading id="deliver-heading" eyebrow="WHAT YOU GET" title={`What We Deliver in ${service.title}`} />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {page.deliverables.map((d, i) => (
            <Reveal as="li" key={d.title} direction="up" delay={i * 70} className="rounded-3xl border border-line bg-card p-6 shadow-card">
              <span className="flex size-8 items-center justify-center rounded-full bg-brand/10 text-brand"><Check className="size-4" aria-hidden="true" /></span>
              <h3 className="mt-4 text-lg font-bold text-ink">{d.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{d.text}</p>
            </Reveal>
          ))}
        </ul>
      </Section>

      {/* Process */}
      <Section labelledBy="process-heading">
        <SectionHeading id="process-heading" eyebrow="OUR PROCESS" title="How We Work on This" />
        <ol className="mx-auto mt-12 max-w-3xl space-y-6">
          {page.process.map((s, i) => (
            <Reveal as="li" key={s.title} direction="up" delay={i * 70} className="flex gap-5">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand-solid to-accent-deep text-sm font-bold text-on-brand">{i + 1}</span>
              <div>
                <h3 className="text-lg font-bold text-ink">{s.title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{s.text}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Technology + pricing */}
      <Section tone="surface" labelledBy="tech-heading">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal direction="left">
            <h2 id="tech-heading" className="text-3xl font-bold tracking-tight">Technology Choices</h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              {page.techNotes.map((p) => (<p key={p}>{p}</p>))}
            </div>
          </Reveal>
          <Reveal direction="right" delay={120}>
            <h2 className="text-3xl font-bold tracking-tight">How We Approach Pricing</h2>
            <p className="mt-5 leading-relaxed text-muted">{page.pricing.intro}</p>
            <ul className="mt-4 space-y-2.5">
              {page.pricing.factors.map((f) => (
                <li key={f} className="flex items-start gap-3 text-sm text-ink">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand"><Check className="size-3" aria-hidden="true" /></span>
                  {f}
                </li>
              ))}
            </ul>
            <p className="mt-4 leading-relaxed text-muted">{page.pricing.outro}</p>
          </Reveal>
        </div>
      </Section>

      {/* Case studies */}
      {related.length > 0 && (
        <Section labelledBy="related-work-heading">
          <SectionHeading id="related-work-heading" eyebrow="RELATED WORK" title="Case Studies Using This Service" />
          <div className="mt-12"><ProjectGrid projects={related} /></div>
        </Section>
      )}

      {/* FAQs */}
      <Section tone="surface" labelledBy="service-faq-heading">
        <SectionHeading id="service-faq-heading" eyebrow="FAQ" title={`${service.title}: Common Questions`} />
        <div className="mt-12"><FaqAccordion items={page.faqs} group="service-faq" /></div>
      </Section>

      {/* Guides */}
      {posts.length > 0 && (
        <Section labelledBy="guides-heading">
          <SectionHeading id="guides-heading" eyebrow="FROM THE BLOG" title="Guides Related to This Service" />
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (<BlogCard key={p.slug} post={p} />))}
          </div>
        </Section>
      )}

      {/* Other services */}
      <Section tone={posts.length > 0 ? "surface" : "white"} labelledBy="other-services-heading" className="!py-14 sm:!py-16">
        <h2 id="other-services-heading" className="text-2xl font-bold tracking-tight">Explore Our Other Services</h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {others.map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand/40 hover:text-brand">
                {s.title} <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      <FinalCTA
        title={`Planning ${service.title}?`}
        description="Tell us what you want to build and we will help you work out the right approach and an estimate."
        primary={{ label: "Contact Us", href: "/contact" }}
        secondary={{ label: "View Our Work", href: "/work" }}
      />
    </>
  );
}

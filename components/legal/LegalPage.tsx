import Link from "next/link";
import { Mail } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { legalConfig, type LegalDocument } from "@/data/legal";
import { breadcrumbJsonLd, absoluteUrl } from "@/lib/seo";
import { Container, Section } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { LegalToc } from "@/components/legal/LegalToc";

function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
}

/** Shared layout for the Terms & Conditions and Privacy Policy pages. All text comes from data/legal.ts. */
export function LegalPage({ doc, other }: { doc: LegalDocument; other: { label: string; href: string } }) {
  const toc = doc.sections.map((s) => ({ id: s.id, title: s.title }));
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": absoluteUrl(`${doc.path}#webpage`),
          name: doc.title,
          url: absoluteUrl(doc.path),
          description: doc.seo.description,
          dateModified: legalConfig.lastUpdated,
          inLanguage: "en",
          isPartOf: { "@id": absoluteUrl("/#website") },
          publisher: { "@id": absoluteUrl("/#organization") },
        }}
      />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: doc.title, path: doc.path }])} />

      <section className="relative overflow-hidden bg-transparent pb-12 pt-32 sm:pb-16 sm:pt-40">
        <div aria-hidden="true" className="bg-grid absolute inset-0" />
        <Container className="relative">
          <nav aria-label="Breadcrumb" className="text-sm text-muted">
            <Link href="/" className="hover:text-brand">Home</Link>
            <span aria-hidden="true" className="mx-2">/</span>
            <span aria-current="page" className="text-ink">{doc.title}</span>
          </nav>
          <p className="mt-6 text-xs font-semibold tracking-[0.2em] text-brand">{doc.eyebrow}</p>
          <h1 className="mt-3 text-balance text-4xl font-medium tracking-tight text-ink sm:text-5xl lg:text-6xl">{doc.title}</h1>
          <p className="mt-5 max-w-3xl text-pretty text-lg leading-relaxed text-muted">{doc.intro}</p>
          <p className="mt-6 inline-flex rounded-full border border-line bg-card px-4 py-1.5 text-sm text-muted shadow-sm">
            Last updated: <time dateTime={legalConfig.lastUpdated} className="ml-1.5 font-semibold text-ink">{formatDate(legalConfig.lastUpdated)}</time>
          </p>
        </Container>
      </section>

      <Section className="!pt-4 sm:!pt-6" labelledBy="legal-content">
        <h2 id="legal-content" className="sr-only">{doc.title} contents</h2>
        <div className="grid gap-10 lg:grid-cols-[17rem_minmax(0,1fr)] lg:gap-16">
          <aside><LegalToc items={toc} /></aside>

          <article className="max-w-3xl">
            {doc.sections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-28 border-b border-line py-9 first:pt-0">
                <h2 id={`${s.id}-title`} className="flex gap-3 text-2xl font-semibold tracking-tight text-ink">
                  <span className="text-brand tabular-nums">{i + 1}.</span>
                  <span>{s.title}</span>
                </h2>
                <div className="mt-4 space-y-4 text-[1.02rem] leading-relaxed text-muted">
                  {s.blocks.map((b, bi) =>
                    b.type === "p" ? (
                      <p key={bi}>{b.text}</p>
                    ) : (
                      <ul key={bi} className="space-y-2.5">
                        {b.items.map((item) => (
                          <li key={item} className="flex gap-3">
                            <span aria-hidden="true" className="mt-[0.7rem] size-1.5 shrink-0 rounded-full bg-brand" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    ),
                  )}
                </div>
              </section>
            ))}

            <div className="mt-12 rounded-3xl border border-line bg-surface p-7 sm:p-9">
              <h2 className="text-xl font-semibold text-ink">Questions about this page?</h2>
              <p className="mt-2 leading-relaxed text-muted">
                If anything here is unclear, or you would like to make a request, email us and we will get back to you.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-brand-solid to-accent-deep px-5 py-2.5 text-sm font-semibold text-on-brand shadow-lg shadow-brand-solid/25 transition hover:-translate-y-0.5 hover:brightness-110"
                >
                  <Mail className="size-4" aria-hidden="true" />
                  {siteConfig.email}
                </a>
                <Link href={other.href} className="text-sm font-semibold text-brand hover:underline">Read our {other.label} →</Link>
              </div>
            </div>
          </article>
        </div>
      </Section>
    </>
  );
}

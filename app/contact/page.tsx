import type { Metadata } from "next";
import { Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/data/site-config";
import { breadcrumbJsonLd, buildMetadata, whatsappUrl } from "@/lib/seo";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Container";
import { JsonLd } from "@/components/ui/JsonLd";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = buildMetadata({
  title: "Contact Us — Start Your Project",
  description:
    "Tell us about your website, web application or custom software project. Request a quote for website development, full-stack applications, e-commerce or MVP development.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsapp = whatsappUrl();
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Contact", path: "/contact" }])} />
      <PageHero
        eyebrow="CONTACT"
        title="Let's Build Something Great Together."
        description={`Have a business idea or software requirement? Get in touch with ${siteConfig.brandName} and let's discuss how we can help.`}
      />
      <Section labelledBy="inquiry-heading" className="!pt-12">
        <div className="grid gap-10 lg:grid-cols-[1.6fr_1fr] lg:gap-14">
          <Reveal direction="left">
            <h2 id="inquiry-heading" className="sr-only">Project inquiry form</h2>
            <ContactForm />
          </Reveal>
          <Reveal as="aside" direction="right" delay={150} aria-labelledby="details-heading" className="h-fit rounded-3xl border border-line bg-surface p-7 sm:p-8">
            <h2 id="details-heading" className="text-xl font-bold">Contact details</h2>
            <ul className="mt-6 space-y-5 text-sm">
              <li className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm"><Mail className="size-5" aria-hidden="true" /></span>
                <div className="min-w-0">
                  <p className="text-muted">Email</p>
                  <a href={`mailto:${siteConfig.email}`} className="break-all font-semibold text-ink hover:text-brand">{siteConfig.email}</a>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white text-brand shadow-sm"><MessageCircle className="size-5" aria-hidden="true" /></span>
                <div>
                  <p className="text-muted">WhatsApp</p>
                  {whatsapp ? (
                    <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="font-semibold text-ink hover:text-brand">
                      Connect on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="font-semibold text-ink">WhatsApp number coming soon</p>
                  )}
                </div>
              </li>
            </ul>
          </Reveal>
        </div>
      </Section>
    </>
  );
}

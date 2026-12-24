import type { Metadata } from "next";
import { siteConfig } from "@/data/site-config";

/** WhatsApp click-to-chat link, or null until a number is set in site-config. */
export function whatsappUrl(): string | null {
  const { number, message } = siteConfig.whatsapp;
  const digits = number.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}?text=${encodeURIComponent(message)}` : null;
}

export function absoluteUrl(path = "/"): string {
  return new URL(path, siteConfig.siteUrl).toString();
}

type PageSeo = {
  title: string;
  description: string;
  /** Route path such as "/services". Used for canonical + og:url. */
  path: string;
  image?: { url: string; alt: string };
  type?: "website" | "article";
  /** Use `title` exactly as given (skip the "| Studio" template suffix). */
  absoluteTitle?: boolean;
};

/** Builds consistent per-page metadata (title, canonical, Open Graph, Twitter). */
export function buildMetadata({ title, description, path, image, type = "website", absoluteTitle }: PageSeo): Metadata {
  const ogImage = image ?? { url: siteConfig.seo.defaultOgImage, alt: siteConfig.seo.defaultTitle };
  const fullTitle = absoluteTitle ? title : `${title} | ${siteConfig.studioName}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      siteName: siteConfig.studioName,
      type,
      locale: "en_US",
      images: [{ url: ogImage.url, width: 1200, height: 630, alt: ogImage.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage.url],
    },
  };
}

/** Only include social profiles that have a real URL (no placeholder links). */
function sameAs(): string[] {
  return siteConfig.socialLinks.map((s) => s.url).filter(Boolean);
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: siteConfig.brandName,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    slogan: siteConfig.tagline,
    email: siteConfig.email,
    contactPoint: [
      { "@type": "ContactPoint", contactType: "sales", email: siteConfig.email, availableLanguage: ["English"], url: absoluteUrl("/contact") },
    ],
    areaServed: ["India", "United States", "United Kingdom", "Canada", "Australia"],
    knowsAbout: ["Web development", "Full-stack web applications", "Custom software", "REST APIs", "E-commerce development"],
    ...(sameAs().length ? { sameAs: sameAs() } : {}),
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: siteConfig.studioName,
    url: absoluteUrl("/"),
    description: siteConfig.description,
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqJsonLd(faqs: Array<{ question: string; answer: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import { ScrollProgress } from "@/components/effects/ScrollProgress";
import { siteConfig } from "@/data/site-config";
import { organizationJsonLd, websiteJsonLd } from "@/lib/seo";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { BackToTop } from "@/components/layout/BackToTop";
import { GoogleAnalytics } from "@/components/layout/GoogleAnalytics";
import { JsonLd } from "@/components/ui/JsonLd";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ffffff",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  verification: { google: "uSW3eoQBvEgUeDYdkn3MfddA5XMEvP3J3k40byFTpiI" },
  applicationName: siteConfig.studioName,
  authors: [{ name: siteConfig.brandName, url: siteConfig.siteUrl }],
  creator: siteConfig.brandName,
  publisher: siteConfig.brandName,
  category: "technology",
  formatDetection: { telephone: false, email: false, address: false },
  title: {
    default: siteConfig.seo.defaultTitle,
    template: siteConfig.seo.titleTemplate,
  },
  description: siteConfig.seo.defaultDescription,
  keywords: [...siteConfig.seo.keywords],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: siteConfig.studioName,
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    url: "/",
    locale: "en_US",
    images: [{ url: siteConfig.seo.defaultOgImage, width: 1200, height: 630, alt: siteConfig.studioName }],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    images: [siteConfig.seo.defaultOgImage],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${geistSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col">
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand-solid focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-on-brand"
        >
          Skip to content
        </a>
        <JsonLd data={organizationJsonLd()} />
        <JsonLd data={websiteJsonLd()} />
        <Navbar />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
        <GoogleAnalytics />
      </body>
    </html>
  );
}


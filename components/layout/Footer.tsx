import Link from "next/link";
import { cacheLife } from "next/cache";
import { siteConfig } from "@/data/site-config";
import { whatsappUrl } from "@/lib/seo";
import { Logo } from "@/components/layout/Logo";
import { Container } from "@/components/ui/Container";

/** Cached so the current year can be computed without making the whole page dynamic. */
async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

const linkClass = "text-sm text-muted transition-colors hover:text-brand";

export function Footer() {
  const whatsapp = whatsappUrl();
  return (
    <footer className="border-t border-line bg-surface">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted">
              {siteConfig.footerTagline}
            </p>
          </div>

          <nav aria-label="Quick links">
            <h2 className="text-sm font-semibold text-ink">Quick Links</h2>
            <ul className="mt-4 space-y-3">
              {siteConfig.navigation.map((item) => (
                <li key={item.href}><Link href={item.href} className={linkClass}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <h2 className="text-sm font-semibold text-ink">Services</h2>
            <ul className="mt-4 space-y-3">
              {siteConfig.footerServices.map((item) => (
                <li key={item.href}><Link href={item.href} className={linkClass}>{item.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-sm font-semibold text-ink">Get in Touch</h2>
            <ul className="mt-4 space-y-3 text-sm text-muted">
              <li><a href={`mailto:${siteConfig.email}`} className={linkClass}>{siteConfig.email}</a></li>
              <li>
                {whatsapp ? (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={linkClass}>Connect on WhatsApp</a>
                ) : (
                  <Link href="/contact" className={linkClass}>Send a project inquiry</Link>
                )}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-line pt-6 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {siteConfig.studioName}. All rights reserved.
          </p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {siteConfig.legal.map((l) => (
              <li key={l.label}><Link href={l.href} className={linkClass}>{l.label}</Link></li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}

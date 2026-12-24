import type { Metadata } from "next";
import { termsDocument } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: termsDocument.seo.title,
  description: termsDocument.seo.description,
  path: termsDocument.path,
});

export default function TermsPage() {
  return <LegalPage doc={termsDocument} other={{ label: "Privacy Policy", href: "/privacy-policy" }} />;
}

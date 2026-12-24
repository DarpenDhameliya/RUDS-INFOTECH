import type { Metadata } from "next";
import { privacyDocument } from "@/data/legal";
import { buildMetadata } from "@/lib/seo";
import { LegalPage } from "@/components/legal/LegalPage";

export const metadata: Metadata = buildMetadata({
  title: privacyDocument.seo.title,
  description: privacyDocument.seo.description,
  path: privacyDocument.path,
});

export default function PrivacyPage() {
  return <LegalPage doc={privacyDocument} other={{ label: "Terms & Conditions", href: "/terms-and-conditions" }} />;
}

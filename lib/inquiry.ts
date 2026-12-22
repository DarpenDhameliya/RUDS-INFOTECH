/**
 * Inquiry form: options, validation and (demo) submission.
 * All form copy lives here so ContactForm.tsx stays purely presentational.
 */
export const serviceOptions = ["Website Development", "Web Application", "E-commerce", "Custom Software", "Other"] as const;
export const budgetOptions = ["Not Decided", "Under $1,000", "$1,000 – $5,000", "$5,000 – $10,000", "Above $10,000"] as const;
export const timelineOptions = ["Immediately", "Within 1 Month", "Within 3 Months", "Flexible"] as const;

export type InquiryValues = {
  name: string;
  email: string;
  company: string;
  service: string;
  budget: string;
  timeline: string;
  message: string;
  /** Honeypot, must stay empty. */
  website?: string;
};

export type InquiryErrors = Partial<Record<keyof InquiryValues, string>>;

export const emptyInquiry: InquiryValues = { name: "", email: "", company: "", service: "", budget: "", timeline: "", message: "" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateInquiry(v: InquiryValues): InquiryErrors {
  const errors: InquiryErrors = {};
  if (v.name.trim().length < 2) errors.name = "Please enter your full name.";
  if (!v.email.trim()) errors.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email.trim())) errors.email = "Please enter a valid email address.";
  if (!v.service) errors.service = "Please choose what you need.";
  if (!v.budget) errors.budget = "Please select an estimated budget.";
  if (!v.timeline) errors.timeline = "Please select an expected timeline.";
  return errors;
}

/** Sends the inquiry to /api/inquiry (app/api/inquiry/route.ts), which emails it. Throws on failure. */
export async function submitInquiry(values: InquiryValues): Promise<void> {
  const res = await fetch("/api/inquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });
  if (!res.ok) throw new Error("Inquiry request failed");
}

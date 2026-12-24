"use client";

import { useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";
import {
  budgetOptions, emptyInquiry, serviceOptions, submitInquiry, timelineOptions, validateInquiry,
  type InquiryErrors, type InquiryValues,
} from "@/lib/inquiry";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

const fieldClass =
  "w-full rounded-xl border bg-card px-4 py-3 text-base text-ink shadow-sm transition-colors placeholder:text-slate-400 focus:border-brand focus:outline-none focus:ring-4 focus:ring-brand/10";

function Field({ id, label, optional, error, children }: { id: string; label: string; optional?: boolean; error?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-ink">
        {label} {optional && <span className="font-normal text-muted">(optional)</span>}
      </label>
      {children}
      {error && <p id={`${id}-error`} role="alert" className="mt-1.5 text-sm text-red-600">{error}</p>}
    </div>
  );
}

export function ContactForm() {
  const [values, setValues] = useState<InquiryValues>(emptyInquiry);
  const [errors, setErrors] = useState<InquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function update<K extends keyof InquiryValues>(key: K, value: string) {
    setValues((v) => ({ ...v, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateInquiry(values);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    setStatus("submitting");
    try {
      await submitInquiry(values);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="rounded-3xl border border-emerald-200 bg-emerald-50 p-8 sm:p-10">
        <CheckCircle2 className="size-10 text-emerald-600" aria-hidden="true" />
        <h2 className="mt-4 text-2xl font-bold text-ink">Thank you — inquiry sent</h2>
        <p className="mt-3 leading-relaxed text-muted">
          We have received your project inquiry and sent a confirmation to <strong>{values.email}</strong>. Our team will get back to you soon.
        </p>
        <Button
          variant="secondary"
          className="mt-6"
          onClick={() => { setValues(emptyInquiry); setErrors({}); setStatus("idle"); }}
        >
          Fill in the form again
        </Button>
      </div>
    );
  }

  const aria = (id: keyof InquiryValues) => ({
    "aria-invalid": errors[id] ? true : undefined,
    "aria-describedby": errors[id] ? `${id}-error` : undefined,
  });
  const border = (id: keyof InquiryValues) => (errors[id] ? "border-red-400" : "border-line");

  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border border-line bg-card p-6 shadow-card sm:p-10">
      <div className="grid gap-6 sm:grid-cols-2">
        {/* Honeypot: hidden from people, bots fill it in. */}
        <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={values.website ?? ""} onChange={(e) => update("website", e.target.value)} />
        <Field id="name" label="Full Name" error={errors.name}>
          <input id="name" name="name" type="text" autoComplete="name" required value={values.name} onChange={(e) => update("name", e.target.value)} className={cn(fieldClass, border("name"))} placeholder="Rud's" {...aria("name")} />
        </Field>
        <Field id="email" label="Email Address" error={errors.email}>
          <input id="email" name="email" type="email" autoComplete="email" required value={values.email} onChange={(e) => update("email", e.target.value)} className={cn(fieldClass, border("email"))} placeholder="rud's@gmail.com" {...aria("email")} />
        </Field>
        <Field id="company" label="Company Name" optional>
          <input id="company" name="company" type="text" autoComplete="organization" value={values.company} onChange={(e) => update("company", e.target.value)} className={cn(fieldClass, "border-line")} placeholder="Your company" />
        </Field>
        <Field id="service" label="What Do You Need?" error={errors.service}>
          <select id="service" name="service" required value={values.service} onChange={(e) => update("service", e.target.value)} className={cn(fieldClass, border("service"))} {...aria("service")}>
            <option value="" disabled>Select a service</option>
            {serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
        <Field id="budget" label="Estimated Budget" error={errors.budget}>
          <select id="budget" name="budget" required value={values.budget} onChange={(e) => update("budget", e.target.value)} className={cn(fieldClass, border("budget"))} {...aria("budget")}>
            <option value="" disabled>Select a budget</option>
            {budgetOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
        <Field id="timeline" label="Expected Timeline" error={errors.timeline}>
          <select id="timeline" name="timeline" required value={values.timeline} onChange={(e) => update("timeline", e.target.value)} className={cn(fieldClass, border("timeline"))} {...aria("timeline")}>
            <option value="" disabled>Select a timeline</option>
            {timelineOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </Field>
        <div className="sm:col-span-2">
          <Field id="message" label="Project Description" optional error={errors.message}>
            <textarea id="message" name="message" rows={6} value={values.message} onChange={(e) => update("message", e.target.value)} className={cn(fieldClass, "resize-y", border("message"))} placeholder="Tell us about your business, idea or requirements…" {...aria("message")} />
          </Field>
        </div>
      </div>

      {status === "error" && (
        <p role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">Something went wrong. Please try again.</p>
      )}

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">We reply to every inquiry by email.</p>
        <Button type="submit" disabled={status === "submitting"} className="w-full sm:w-auto" arrow={status !== "submitting"}>
          {status === "submitting" ? (<><Loader2 className="size-4 animate-spin" aria-hidden="true" /> Sending…</>) : "Send Project Inquiry"}
        </Button>
      </div>
    </form>
  );
}

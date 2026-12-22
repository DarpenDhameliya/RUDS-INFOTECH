import nodemailer from "nodemailer";
import { siteConfig } from "@/data/site-config";
import { validateInquiry, type InquiryValues } from "@/lib/inquiry";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const clean = (s: unknown, max: number) => (typeof s === "string" ? s.trim().slice(0, max) : "");

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success, send nothing.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const v: InquiryValues = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    company: clean(body.company, 160),
    service: clean(body.service, 120),
    budget: clean(body.budget, 120),
    timeline: clean(body.timeline, 120),
    message: clean(body.message, 5000),
  };
  if (Object.keys(validateInquiry(v)).length) {
    return Response.json({ ok: false, error: "Please check the form and try again." }, { status: 422 });
  }

  const { SMTP_USER, SMTP_PASS } = process.env;
  if (!SMTP_USER || !SMTP_PASS) {
    console.error("Inquiry email is not configured: set SMTP_USER and SMTP_PASS in .env.local");
    return Response.json({ ok: false, error: "Email is not configured yet." }, { status: 503 });
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST ?? "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT ?? 465),
    secure: (process.env.SMTP_PORT ?? "465") === "465",
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  const inbox = process.env.INQUIRY_TO ?? siteConfig.email;
  const from = `"${siteConfig.brandName}" <${SMTP_USER}>`;
  const rows: [string, string][] = [
    ["Name", v.name], ["Email", v.email], ["Company", v.company || "—"], ["Service", v.service],
    ["Budget", v.budget], ["Timeline", v.timeline],
  ];
  const table = rows
    .map(([k, val]) => `<tr><td style="padding:6px 12px 6px 0;color:#64748b">${k}</td><td style="padding:6px 0"><strong>${esc(val)}</strong></td></tr>`)
    .join("");
  const message = v.message || "(No description provided)";
  const messageHtml = esc(message).replace(/\n/g, "<br>");

  try {
    // 1) Notification to the company inbox. Reply goes straight to the visitor.
    await transporter.sendMail({
      from,
      to: inbox,
      replyTo: `"${v.name.replace(/"/g, "")}" <${v.email}>`,
      subject: `New project inquiry from ${v.name}`,
      text: `${rows.map(([k, val]) => `${k}: ${val}`).join("\n")}\n\nProject description:\n${message}`,
      html: `<table>${table}</table><p style="margin-top:16px;color:#64748b">Project description</p><p>${messageHtml}</p>`,
    });

    // 2) Confirmation to the visitor. A failure here must not fail the inquiry.
    try {
      await transporter.sendMail({
        from,
        to: v.email,
        replyTo: inbox,
        subject: `We received your inquiry — ${siteConfig.brandName}`,
        text: `Hi ${v.name},\n\nThank you for contacting ${siteConfig.brandName}. We have received your project inquiry and will get back to you soon.\n\nYour message:\n${message}\n\nRegards,\n${siteConfig.brandName}`,
        html: `<p>Hi ${esc(v.name)},</p><p>Thank you for contacting <strong>${esc(siteConfig.brandName)}</strong>. We have received your project inquiry and will get back to you soon.</p><p style="color:#64748b">Your message</p><p>${messageHtml}</p><p>Regards,<br>${esc(siteConfig.brandName)}</p>`,
      });
    } catch (err) {
      console.error("Confirmation email failed", err);
    }
  } catch (err) {
    console.error("Inquiry email failed", err);
    return Response.json({ ok: false, error: "Could not send your inquiry." }, { status: 502 });
  }

  return Response.json({ ok: true });
}

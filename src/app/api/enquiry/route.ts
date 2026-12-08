import nodemailer from "nodemailer";
import { site } from "@/config/site";
import { teamEnquiryEmail, visitorConfirmationEmail, type Message } from "@/lib/enquiryEmail";

export const runtime = "nodejs";

interface Mail extends Message {
  to: string[];
  replyTo: string;
}

/** Sends one email. Gmail SMTP (sends from the Gmail address itself, to anyone) is preferred; Resend is the fallback. */
async function deliver(mail: Mail): Promise<boolean> {
  const { SMTP_USER, SMTP_PASS, RESEND_API_KEY, CONTACT_FROM_EMAIL } = process.env;
  try {
    if (SMTP_USER && SMTP_PASS) {
      const transporter = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: SMTP_USER, pass: SMTP_PASS } });
      await transporter.sendMail({ from: `${site.name} <${SMTP_USER}>`, to: mail.to, replyTo: mail.replyTo, subject: mail.subject, html: mail.html, text: mail.text });
      return true;
    }
    // Resend REST API: no SDK needed. CONTACT_FROM_EMAIL is the full sender, e.g. "Discovery Taj <info@your-verified-domain>".
    // Without a verified domain it falls back to onboarding@resend.dev, which only delivers to the Resend account owner.
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL?.trim() || `${site.name} <onboarding@resend.dev>`,
        to: mail.to,
        reply_to: mail.replyTo,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
      }),
    });
    return res.ok;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const { SMTP_USER, SMTP_PASS, RESEND_API_KEY, MAIL_TO } = process.env;
  if (!MAIL_TO || (!(SMTP_USER && SMTP_PASS) && !RESEND_API_KEY)) {
    return Response.json({ error: "Email not configured" }, { status: 503 });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { kind, ...fields } = body;
  if (kind !== "enquiry" && kind !== "newsletter") {
    return Response.json({ error: "Invalid kind" }, { status: 400 });
  }
  const email = typeof fields.email === "string" ? fields.email.trim() : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Invalid email" }, { status: 400 });
  }

  const to = MAIL_TO.split(",").map((a) => a.trim());
  const sent = await deliver({ ...teamEnquiryEmail({ ...fields, email }, kind), to, replyTo: email });
  if (!sent) return Response.json({ error: "Send failed" }, { status: 502 });

  // Auto-reply is best-effort: the team already has the enquiry, so a failure here must not fail the request.
  if (kind === "enquiry") {
    await deliver({ ...visitorConfirmationEmail({ ...fields, email }), to: [email], replyTo: site.email });
  }
  return Response.json({ ok: true });
}

import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const { SMTP_USER, SMTP_PASS, RESEND_API_KEY, MAIL_TO, CONTACT_FROM_EMAIL } = process.env;
  // Gmail SMTP (sends from the Gmail address itself, to anyone) is preferred; Resend is the fallback.
  const useSmtp = !!(SMTP_USER && SMTP_PASS);
  if (!MAIL_TO || (!useSmtp && !RESEND_API_KEY)) {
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

  const rows = Object.entries(fields)
    .slice(0, 20)
    .filter(([, v]) => v !== undefined && v !== "")
    .map(([k, v]): [string, string] => [k.slice(0, 40), String(v).slice(0, 4000)])
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v)}</td></tr>`)
    .join("");

  const subject = `New ${kind} from ${String(fields.name ?? email)}`.replace(/[\r\n]/g, " ");
  const html = `<table cellpadding="6">${rows}</table>`;
  const to = MAIL_TO.split(",").map((a) => a.trim());

  try {
    if (useSmtp) {
      const transporter = nodemailer.createTransport({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: SMTP_USER, pass: SMTP_PASS } });
      await transporter.sendMail({ from: `Discovery Taj Website <${SMTP_USER}>`, to, replyTo: email, subject, html });
    } else {
      // Resend REST API: no SDK needed. CONTACT_FROM_EMAIL is the full sender, e.g. "Discovery Taj <info@your-verified-domain>".
      // Without a verified domain it falls back to onboarding@resend.dev, which only delivers to the Resend account owner.
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: CONTACT_FROM_EMAIL?.trim() || "Discovery Taj Website <onboarding@resend.dev>", to, reply_to: email, subject, html }),
      });
      if (!res.ok) return Response.json({ error: "Send failed" }, { status: 502 });
    }
  } catch {
    return Response.json({ error: "Send failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}

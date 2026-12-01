import nodemailer from "nodemailer";

export const runtime = "nodejs";

const esc = (s: unknown) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  const { SMTP_USER, SMTP_PASS, MAIL_TO } = process.env;
  if (!SMTP_USER || !SMTP_PASS || !MAIL_TO) {
    return Response.json({ error: "SMTP not configured" }, { status: 503 });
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

  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
  });

  try {
    await transporter.sendMail({
      from: `Discovery Taj Website <${SMTP_USER}>`,
      to: MAIL_TO.split(",").map((a) => a.trim()),
      replyTo: email,
      subject: `New ${kind} from ${String(fields.name ?? email)}`.replace(/[\r\n]/g, " "),
      html: `<table cellpadding="6">${rows}</table>`,
    });
  } catch {
    return Response.json({ error: "Send failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}

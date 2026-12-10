import nodemailer, { type Transporter } from "nodemailer";

// ── Gmail SMTP lead mailer ───────────────────────────────────────────────────
// Sends a lead-notification email through a Gmail account using an App Password
// (Gmail blocks normal-password SMTP). Everything is env-driven and the whole
// thing no-ops gracefully when not configured, so local/dev never crashes.
//
// Required env:
//   GMAIL_USER          the Gmail address that authenticates SMTP (the login)
//   GMAIL_APP_PASSWORD  a 16-char Google App Password (needs 2FA on the account)
// Optional env:
//   LEAD_FROM_EMAIL     "send mail as" address; falls back to GMAIL_USER. Note:
//                       Gmail only honours this if it's a VERIFIED alias on the
//                       account, otherwise it silently rewrites it to GMAIL_USER.
//   LEAD_TO_EMAIL       where leads land; falls back to GMAIL_USER.

let cached: Transporter | null = null;

function getTransport(): Transporter | null {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) return null;
  if (cached) return cached;
  cached = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: { user, pass },
  });
  return cached;
}

export function isMailerConfigured(): boolean {
  return Boolean(process.env.GMAIL_USER && process.env.GMAIL_APP_PASSWORD);
}

export interface Lead {
  /** May be empty: a lead is valid with just a way to reach them. */
  name: string;
  /** At least one of email / phone is always set (enforced by capture_lead). */
  email?: string;
  phone?: string;
  intent: string;
  /** Page the visitor was on when the lead was captured. */
  page?: string;
  /** Rough location from the host's geo headers, when available. */
  location?: string;
  /** The whole chat so far, so a thin lead still has context. */
  transcript?: string;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/**
 * Email a captured lead to the owner. Returns true if actually sent.
 * Never throws — a mail failure must not break the chat response.
 */
export async function sendLeadEmail(lead: Lead): Promise<boolean> {
  const transport = getTransport();
  if (!transport) {
    console.warn("[mailer] SMTP not configured — lead not emailed:", JSON.stringify(lead));
    return false;
  }

  const to = process.env.LEAD_TO_EMAIL || process.env.GMAIL_USER!;
  const from = process.env.LEAD_FROM_EMAIL || process.env.GMAIL_USER!;
  const who = lead.name || lead.email || lead.phone || "website visitor";
  const waDigits = lead.phone?.replace(/\D/g, "");

  const row = (label: string, value?: string) =>
    value ? `${(label + ":").padEnd(10)}${value}\n` : "";
  const htmlRow = (label: string, valueHtml?: string) =>
    valueHtml ? `<p style="margin:0 0 4px"><b>${label}:</b> ${valueHtml}</p>` : "";

  try {
    await transport.sendMail({
      from: `"Hamd's AI twin" <${from}>`,
      to,
      // Reply goes straight to the visitor when they gave an email.
      ...(lead.email ? { replyTo: lead.email } : {}),
      subject: `New lead from the site: ${who}`,
      text:
        `New lead captured by the chatbot\n\n` +
        row("Name", lead.name || "(not given)") +
        row("Email", lead.email) +
        row("Phone", lead.phone) +
        row("Page", lead.page) +
        row("Location", lead.location) +
        `\nWhat they need:\n${lead.intent}\n` +
        (lead.transcript ? `\n── Full conversation ──\n\n${lead.transcript}\n` : ""),
      html:
        `<h2 style="margin:0 0 12px">New lead from the site</h2>` +
        htmlRow("Name", esc(lead.name || "(not given)")) +
        htmlRow(
          "Email",
          lead.email ? `<a href="mailto:${esc(lead.email)}">${esc(lead.email)}</a>` : undefined
        ) +
        htmlRow(
          "Phone",
          lead.phone
            ? `${esc(lead.phone)}` +
                (waDigits ? ` (<a href="https://wa.me/${waDigits}">WhatsApp</a>)` : "")
            : undefined
        ) +
        htmlRow("Page", lead.page ? esc(lead.page) : undefined) +
        htmlRow("Location", lead.location ? esc(lead.location) : undefined) +
        `<p style="margin:12px 0 4px"><b>What they need:</b></p>` +
        `<p style="margin:0;white-space:pre-wrap">${esc(lead.intent)}</p>` +
        (lead.transcript
          ? `<h3 style="margin:20px 0 8px">Full conversation</h3>` +
            `<div style="margin:0;padding:12px;background:#f6f5fb;border:1px solid #ddd;border-radius:6px;white-space:pre-wrap;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:13px;line-height:1.5">${esc(lead.transcript)}</div>`
          : ""),
    });
    return true;
  } catch (err) {
    console.error("[mailer] failed to send lead email:", err);
    return false;
  }
}

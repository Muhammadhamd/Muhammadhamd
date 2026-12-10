import type { UIMessage } from "ai";

// ── Lead-capture guards ──────────────────────────────────────────────────────
// The model used to fire capture_lead the moment a visitor showed interest,
// filling the gaps with placeholders ("Visitor", "pending"), so the lead email
// arrived with no way to reach the person. These helpers make the server the
// judge: a lead only goes out with an email or phone number the visitor
// actually typed, and it always carries the whole conversation for context.

const PLACEHOLDER =
  /^(pending|unknown|n\/?a|na|none|null|undefined|tbd|tba|not (given|provided|shared)|-+|\?+)$/i;
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[a-z]{2,}$/i;

function textOf(m: UIMessage): string {
  return m.parts
    .map((p) => (p.type === "text" ? p.text : ""))
    .join("\n")
    .trim();
}

/** Everything the visitor typed, used to check the bot didn't invent contact details. */
export function visitorText(messages: UIMessage[]): string {
  return messages
    .filter((m) => m.role === "user")
    .map(textOf)
    .join("\n");
}

/** The visitor's name, or "" for placeholders like "Visitor" / "unknown". */
export function cleanName(v?: string): string {
  const s = (v ?? "").trim();
  if (!s || PLACEHOLDER.test(s) || /^(visitor|guest|anonymous|user|website visitor)\b/i.test(s)) return "";
  return s.slice(0, 120);
}

/** A well-formed email that appears in what the visitor typed, or "". */
export function verifiedEmail(v: string | undefined, typed: string): string {
  const s = (v ?? "").trim();
  if (!EMAIL_RE.test(s)) return "";
  return typed.toLowerCase().includes(s.toLowerCase()) ? s : "";
}

/**
 * A phone/WhatsApp number that appears in what the visitor typed, or "".
 * The model may reformat it (add a country code, drop a leading 0), so we
 * match on the last 7 digits of any number-like run the visitor typed.
 */
export function verifiedPhone(v: string | undefined, typed: string): string {
  const s = (v ?? "").trim();
  if (!/^\+?[\d\s().-]{7,25}$/.test(s)) return "";
  const digits = s.replace(/\D/g, "");
  if (digits.length < 7 || digits.length > 15) return "";
  const tail = digits.slice(-7);
  const runs = typed.match(/\+?\d[\d\s().-]{5,}\d/g) ?? [];
  return runs.some((r) => r.replace(/\D/g, "").includes(tail)) ? s : "";
}

/** The chat as plain text ("Visitor: …" / "Bot: …"), capped so the email stays sane. */
export function formatTranscript(messages: UIMessage[], maxMessages = 60, maxChars = 2000): string {
  const recent = messages.slice(-maxMessages);
  const out: string[] = [];
  if (messages.length > recent.length) {
    out.push(`(${messages.length - recent.length} earlier messages left out)`);
  }
  for (const m of recent) {
    const text = textOf(m);
    if (!text) continue;
    const who = m.role === "user" ? "Visitor" : m.role === "assistant" ? "Bot" : m.role;
    out.push(`${who}: ${text.length > maxChars ? `${text.slice(0, maxChars)}…` : text}`);
  }
  return out.join("\n\n");
}

/** Page the chat was on and a rough location, from request headers (Vercel geo). */
export function requestContext(request: Request): { page?: string; location?: string } {
  const h = request.headers;
  let page: string | undefined;
  try {
    const ref = h.get("referer");
    if (ref) page = new URL(ref).pathname;
  } catch {
    // Malformed referer: just leave the page out.
  }
  const dec = (v: string | null) => {
    if (!v) return "";
    try {
      return decodeURIComponent(v);
    } catch {
      return v;
    }
  };
  const location =
    [dec(h.get("x-vercel-ip-city")), dec(h.get("x-vercel-ip-country-region")), h.get("x-vercel-ip-country") || ""]
      .filter(Boolean)
      .join(", ") || undefined;
  return { page, location };
}

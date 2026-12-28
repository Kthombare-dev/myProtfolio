import { createHash } from "node:crypto";
import { profile } from "@/content/profile";
import type { Postcard } from "@/lib/postcard";

const TIMEOUT_MS = 10_000;

const settings = () => ({
  apiKey: process.env.RESEND_API_KEY,
  from: process.env.CONTACT_EMAIL_FROM,
});

export function canSendEmail() {
  const { apiKey, from } = settings();
  return Boolean(apiKey && from);
}

/**
 * Emails a postcard to Ketan through Resend. True only once Resend accepts it.
 * It is plain text, so nothing a visitor types can become markup.
 */
export async function sendEmail({ intent, name, email, message }: Postcard) {
  const { apiKey, from } = settings();
  if (!apiKey || !from) return false;

  const body = JSON.stringify({
    from,
    to: profile.email,
    reply_to: email,
    subject: intent.subject,
    text: `${message}\n\n--\nFrom: ${name}\nEmail: ${email}\nReason: ${intent.label}\n\nSent from the postcard on your portfolio. Reply to answer ${name}.`,
  });

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        // Resend sends the same key only once a day, so a retry cannot arrive twice.
        "Idempotency-Key": createHash("sha256").update(body).digest("hex"),
      },
      body,
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) console.error(`Postcard not sent: Resend answered ${response.status}.`);
    return response.ok;
  } catch {
    console.error("Postcard not sent: could not reach Resend.");
    return false;
  }
}

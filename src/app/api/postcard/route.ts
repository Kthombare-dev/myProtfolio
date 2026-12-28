import { readPostcard } from "@/lib/postcard";
import { createLimiter } from "@/lib/rate-limit";
import { canSendEmail, sendEmail } from "@/lib/send-email";

const MAX_BODY = 20_000;
const TEN_MINUTES = 600_000;
const allow = createLimiter(5, TEN_MINUTES);

const refuse = (status: number, error: string, details?: object) =>
  Response.json({ ok: false, error, ...details }, { status });

/** Browsers always send Origin with a POST, and pages can't fake it. */
function isFromThisSite(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin || !URL.canParse(origin)) return false;
  return new URL(origin).host === request.headers.get("host");
}

function parseObject(text: string): Record<string, unknown> | undefined {
  try {
    const value: unknown = JSON.parse(text);
    return typeof value === "object" && value !== null ? { ...value } : undefined;
  } catch {
    return undefined;
  }
}

export async function POST(request: Request) {
  if (!canSendEmail()) return refuse(503, "unavailable");
  if (!isFromThisSite(request)) return refuse(403, "forbidden");
  if (Number(request.headers.get("content-length")) > MAX_BODY) return refuse(413, "too-long");

  const visitor = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (!allow(visitor)) return refuse(429, "too-many");

  const text = await request.text();
  if (text.length > MAX_BODY) return refuse(413, "too-long");
  const input = parseObject(text);
  // People never see the "website" field. Only bots fill it in.
  if (!input || input.website) return refuse(400, "invalid");

  const { postcard, errors } = readPostcard(input);
  if (!postcard) return refuse(400, "invalid", { fields: errors });

  return (await sendEmail(postcard)) ? Response.json({ ok: true }) : refuse(502, "not-sent");
}

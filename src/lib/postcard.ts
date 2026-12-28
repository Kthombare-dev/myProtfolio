import { intents, type Intent } from "@/content/contact";

/** Shared by the form and the server, so both apply the same rules. */
export const LIMITS = { name: 80, email: 254, message: 2000 } as const;

export type Postcard = {
  intent: Intent;
  name: string;
  email: string;
  message: string;
};
export type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@<>(),;:"\\[\].]{2,}$/;

const asText = (value: unknown) => (typeof value === "string" ? value : "");

/** Line breaks in a name or address could add email headers, so they become spaces. */
const oneLine = (value: unknown) =>
  asText(value)
    .replace(/[\p{Cc}\u2028\u2029]+/gu, " ")
    .trim();

const manyLines = (value: unknown) =>
  asText(value)
    .replace(/\r\n?/g, "\n")
    .replace(/[^\P{Cc}\n\t]/gu, "")
    .trim();

type Input = Partial<Record<keyof Omit<Postcard, "intent"> | "intentId", unknown>>;
type Result = { postcard: Postcard; errors?: never } | { postcard?: never; errors: FieldErrors };

export function readPostcard(input: Input, { needsEmail = true } = {}): Result {
  const intent = intents.find(({ id }) => id === input.intentId);
  const name = oneLine(input.name);
  const email = oneLine(input.email);
  const message = manyLines(input.message);
  const errors: FieldErrors = {};

  if (!message) errors.message = "Please write a short message.";
  else if (message.length > LIMITS.message) {
    errors.message = `Please keep it under ${LIMITS.message} characters.`;
  }

  if (!name) errors.name = "Please add your name.";
  else if (name.length > LIMITS.name) errors.name = "That name is too long.";

  if (needsEmail && (email.length > LIMITS.email || !EMAIL.test(email))) {
    errors.email = email ? "Please check this email address." : "Please add your email.";
  }

  if (!intent || Object.keys(errors).length > 0) return { errors };
  return { postcard: { intent, name, email, message } };
}

type Note = Pick<Postcard, "name" | "message"> & { subject: string };

const signed = ({ name, message }: Note) => [message, name].filter(Boolean).join("\n\n");

export const noteAsText = (note: Note) => `${note.subject}\n\n${signed(note)}`;

export function draftLink(to: string, note: Note) {
  const subject = encodeURIComponent(note.subject);
  // Mail apps expect line breaks as CRLF.
  const body = encodeURIComponent(signed(note).replaceAll("\n", "\r\n"));
  return `mailto:${to}?subject=${subject}&body=${body}`;
}

/** For people who read email in the browser, where a `mailto:` link often does nothing. */
export function gmailLink(to: string, note: Note) {
  const query = new URLSearchParams({ view: "cm", fs: "1", to, su: note.subject, body: signed(note) });
  return `https://mail.google.com/mail/?${query}`;
}

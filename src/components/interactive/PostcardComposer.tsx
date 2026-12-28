"use client";

import { useEffect, useRef, useState, type ReactNode, type SubmitEvent } from "react";
import { intents, type Intent } from "@/content/contact";
import { ExternalLink } from "@/components/ui/ExternalLink";
import { draftLink, gmailLink, LIMITS, noteAsText, readPostcard, type FieldErrors } from "@/lib/postcard";

const TIMEOUT_MS = 15_000;

/** For people who start writing without picking a reason. They can still change it. */
const justSayingHello = intents[2];

type Status = "writing" | "sending" | "sent" | "failed" | "limited" | "drafted";
type CopyState = "idle" | "copied" | "blocked";

type PostcardComposerProps = {
  email: string;
  /** False until an email provider is configured. The button then opens a draft instead. */
  canSend: boolean;
};

const copyLabels: Record<CopyState, string> = {
  idle: "Copy message",
  copied: "Copied",
  blocked: "Couldn’t copy",
};

export function PostcardComposer({ email: ownerEmail, canSend }: PostcardComposerProps) {
  const [intent, setIntent] = useState<Intent>();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("writing");
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [sentOn, setSentOn] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const confirmationRef = useRef<HTMLParagraphElement>(null);
  /** Set at once, unlike state, so a fast double click cannot send twice. */
  const isSending = useRef(false);

  useEffect(() => {
    // The button that had focus is gone, so hand it to the confirmation.
    if (status === "sent") confirmationRef.current?.focus({ preventScroll: true });
  }, [status]);

  useEffect(() => {
    if (copyState === "idle") return;
    const reset = setTimeout(() => setCopyState("idle"), 2200);
    return () => clearTimeout(reset);
  }, [copyState]);

  const isLocked = status === "sending" || status === "sent";
  const note = { name: name.trim(), subject: intent?.subject ?? "", message };
  const draft = draftLink(ownerEmail, note);

  const submit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending.current || isLocked) return;
    if (!intent) {
      // Nothing written yet. Focusing the message also opens the other fields.
      formRef.current?.querySelector<HTMLElement>('[name="message"]')?.focus();
      return;
    }

    const input = { intentId: intent.id, name, email, message };
    const { errors: found } = readPostcard(input, { needsEmail: canSend });
    setErrors(found ?? {});
    if (found) {
      const [firstInvalid] = Object.keys(found);
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!canSend) {
      location.assign(draft);
      setStatus("drafted");
      return;
    }

    isSending.current = true;
    setStatus("sending");
    const website = new FormData(event.currentTarget).get("website");
    try {
      const response = await fetch("/api/postcard", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...input, website }),
        signal: AbortSignal.timeout(TIMEOUT_MS),
      });
      if (response.ok) {
        setSentOn(new Date().toLocaleDateString("en-GB", { day: "2-digit", month: "short" }));
        setStatus("sent");
      } else {
        setStatus(response.status === 429 ? "limited" : "failed");
      }
    } catch {
      setStatus("failed");
    } finally {
      isSending.current = false;
    }
  };

  const copyNote = async () => {
    if (!message.trim()) {
      setErrors({ message: "Please write a short message." });
      formRef.current?.querySelector<HTMLElement>('[name="message"]')?.focus();
      return;
    }
    try {
      await navigator.clipboard.writeText(noteAsText(note));
      setCopyState("copied");
    } catch {
      setCopyState("blocked");
    }
  };

  const startAgain = () => {
    setMessage("");
    setStatus("writing");
    formRef.current?.querySelector<HTMLElement>('[name="message"]')?.focus();
  };

  return (
    <form className="composer" ref={formRef} data-status={status} noValidate onSubmit={submit}>
      <p className="invitation handwritten">Leave me a note.</p>
      <fieldset className="intents" disabled={isLocked}>
        <legend>What brings you here?</legend>
        <div>
          {intents.map((option) => (
            <label key={option.id} className="intent">
              <input
                type="radio"
                name="intent"
                value={option.id}
                checked={intent === option}
                onChange={() => setIntent(option)}
              />
              <span>
                {option.label}
                <svg viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true">
                  <path pathLength={1} d="M2 5C22 1 60 1 98 3C70 3 40 5 24 7" />
                </svg>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="note">
        <Field id="message" label="Your message" error={errors.message} isWide>
          {(field) => (
            <textarea
              {...field}
              rows={4}
              maxLength={LIMITS.message}
              placeholder={intent?.placeholder ?? "Write your message here..."}
              readOnly={isLocked}
              onFocus={() => setIntent((current) => current ?? justSayingHello)}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
            />
          )}
        </Field>
        {intent && (
          <>
            <Field id="name" label="Your name" error={errors.name} isWide={!canSend}>
              {(field) => (
                <input
                  {...field}
                  type="text"
                  autoComplete="name"
                  maxLength={LIMITS.name}
                  readOnly={isLocked}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                />
              )}
            </Field>
            {canSend && (
              <Field id="email" label="Your email" error={errors.email}>
                {(field) => (
                  <input
                    {...field}
                    type="email"
                    autoComplete="email"
                    maxLength={LIMITS.email}
                    readOnly={isLocked}
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                )}
              </Field>
            )}
          </>
        )}
        <input
          className="for-bots"
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        {status === "sent" && <InkStamp date={sentOn} />}

        {status === "sent" ? (
          <div className="sent">
            <p ref={confirmationRef} tabIndex={-1}>
              <b>Your postcard is on its way.</b> Thanks for reaching out. I’ll get back to you as
              soon as I can.
            </p>
            <button type="button" className="text-button" onClick={startAgain}>
              Write another postcard
            </button>
          </div>
        ) : (
          <div className="send-row">
            <button type="submit" className="button" aria-disabled={status === "sending"}>
              {!canSend && "Open email draft"}
              {canSend && (status === "sending" ? "Sending..." : "Send postcard")}
            </button>
            {canSend ? (
              <small>
                {intent
                  ? "I’ll only use your details to reply."
                  : "It comes straight to my inbox."}
              </small>
            ) : (
              <button type="button" className="text-button" onClick={copyNote}>
                <span aria-live="polite">{copyLabels[copyState]}</span>
              </button>
            )}
          </div>
        )}

        <div className="send-status" role="status">
          {status === "sending" && <span className="visually-hidden">Sending your postcard</span>}
          {status === "drafted" && (
            <>
              Not sent yet: finish it in your email app. Nothing opened?{" "}
              <ExternalLink href={gmailLink(ownerEmail, note)}>Open it in Gmail</ExternalLink>.
            </>
          )}
          {(status === "failed" || status === "limited") && (
            <>
              {status === "failed"
                ? "Couldn’t send your postcard. Your note is safe — try again or "
                : "That’s a few postcards in a row. Your note is safe — try again in ten minutes or "}
              <a href={draft}>open it in your email app</a>.
            </>
          )}
        </div>
      </div>
    </form>
  );
}

type FieldProps = {
  id: string;
  label: string;
  error?: string;
  isWide?: boolean;
  children: (attributes: {
    id: string;
    name: string;
    "aria-required": true;
    "aria-invalid"?: true;
    "aria-describedby"?: string;
  }) => ReactNode;
};

function Field({ id, label, error, isWide, children }: FieldProps) {
  const inputId = `postcard-${id}`;
  const errorId = `${inputId}-error`;
  return (
    <div className={isWide ? "field wide" : "field"}>
      <label htmlFor={inputId}>
        {label}
      </label>
      {children({
        id: inputId,
        name: id,
        "aria-required": true,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? errorId : undefined,
      })}
      {error && (
        <p className="field-error" id={errorId}>
          {error}
        </p>
      )}
    </div>
  );
}

function InkStamp({ date }: { date: string }) {
  return (
    <svg className="ink-stamp" viewBox="0 0 120 120" aria-hidden="true">
      <circle cx="60" cy="60" r="55" />
      <circle cx="60" cy="60" r="46" />
      <path d="M17 46h86M17 74h86" />
      <text x="60" y="66">
        POSTED
      </text>
      <text x="60" y="92" className="ink-date">
        {date}
      </text>
    </svg>
  );
}

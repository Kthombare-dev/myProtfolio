"use client";

import { useEffect, useState } from "react";

const messages = {
  idle: "Copy email",
  copied: "Copied",
  failed: "Select the address to copy",
};

export function CopyEmailButton({ email }: { email: string }) {
  const [status, setStatus] = useState<keyof typeof messages>("idle");

  useEffect(() => {
    if (status === "idle") return;
    const reset = setTimeout(() => setStatus("idle"), 2200);
    return () => clearTimeout(reset);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  };

  return (
    <button
      type="button"
      className={status === "copied" ? "copy-email copied" : "copy-email"}
      aria-live="polite"
      onClick={copy}
    >
      {messages[status]}
    </button>
  );
}

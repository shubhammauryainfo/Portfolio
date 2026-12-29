"use client";

import { useState } from "react";
import { FiCheck, FiCopy, FiMail } from "react-icons/fi";

type EmailCopyButtonProps = {
  email: string;
  compact?: boolean;
};

export function EmailCopyButton({ email, compact = false }: EmailCopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  if (compact) {
    return (
      <button
        type="button"
        onClick={handleCopy}
        aria-label={copied ? "Email copied" : `Copy email address ${email}`}
        className="mono-label inline-flex items-center gap-2 border-2 border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] px-3 py-1.5 text-xs font-bold text-[color:var(--text-main)] shadow-[3px_3px_0_var(--shadow-accent)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[color:var(--accent-main)] hover:text-[color:var(--accent-ink)]"
      >
        <FiMail className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span className="truncate">{copied ? "Copied!" : email}</span>
        {copied ? (
          <FiCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        ) : (
          <FiCopy className="h-3.5 w-3.5 shrink-0 opacity-75" aria-hidden="true" />
        )}
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </button>
    );
  }

  return (
    <div className="brutal-card-static flex flex-wrap items-center justify-between gap-3 p-4">
      <div className="flex min-w-0 items-center gap-3">
        <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--accent-main)] text-lg text-[color:var(--accent-ink)] shadow-[4px_4px_0_var(--shadow-accent)]">
          <FiMail aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="mono-label text-[11px] font-bold uppercase tracking-[0.16em] text-[color:var(--text-soft)]">
            Direct Email
          </p>
          <a
            href={`mailto:${email}`}
            className="block truncate text-sm font-bold text-[color:var(--text-main)] underline decoration-2 underline-offset-4 hover:text-[color:var(--accent-pop)] sm:text-base"
          >
            {email}
          </a>
        </div>
      </div>
      <button
        type="button"
        onClick={handleCopy}
        className="comic-button-outline shrink-0 px-3.5 py-2 text-xs"
      >
        {copied ? <FiCheck aria-hidden="true" /> : <FiCopy aria-hidden="true" />}
        <span>{copied ? "Copied" : "Copy"}</span>
        <span className="sr-only" aria-live="polite">
          {copied ? "Email address copied to clipboard" : ""}
        </span>
      </button>
    </div>
  );
}

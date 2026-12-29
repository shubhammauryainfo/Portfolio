"use client";

import { useRouter } from "next/navigation";
import { startTransition, useEffect, useState } from "react";
import { FiAlertCircle, FiCheckCircle, FiLoader, FiSend } from "react-icons/fi";

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
  _hp_check: string; // Honeypot field — must stay empty for real users.
};

const initialState: FormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
  _hp_check: ""
};

export function ContactForm() {
  const router = useRouter();
  const [form, setForm] = useState<FormState>(initialState);
  const [startedAt, setStartedAt] = useState<number>(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    setStartedAt(Date.now());
  }, []);

  const updateField = (field: keyof FormState, value: string) => {
    setForm((current) => ({
      ...current,
      [field]: value
    }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...form,
          startedAt
        })
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        throw new Error(data.error || "Something went wrong while sending your message.");
      }

      setStatus("success");
      setForm(initialState);

      window.setTimeout(() => {
        startTransition(() => {
          router.push("/thankyou");
        });
      }, 1100);
    } catch (error) {
      setStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Something went wrong while sending your message."
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-5" noValidate={false}>
      {/* Honeypot field hidden from assistive tech and browser autofill */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-hp-check">Leave this field empty</label>
        <input
          id="contact-hp-check"
          type="text"
          name="_hp_check"
          tabIndex={-1}
          autoComplete="new-password"
          data-lpignore="true"
          data-form-type="other"
          value={form._hp_check}
          onChange={(event) => updateField("_hp_check", event.target.value)}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label
            htmlFor="contact-name"
            className="mono-label block text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)]"
          >
            Name <span className="text-[color:var(--accent-pop)]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            name="name"
            placeholder="Your name"
            autoComplete="name"
            required
            maxLength={100}
            value={form.name}
            onChange={(event) => updateField("name", event.target.value)}
            className="comic-input"
          />
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="contact-email"
            className="mono-label block text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)]"
          >
            Email <span className="text-[color:var(--accent-pop)]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            name="email"
            placeholder="you@example.com"
            autoComplete="email"
            required
            maxLength={150}
            value={form.email}
            onChange={(event) => updateField("email", event.target.value)}
            className="comic-input"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-subject"
          className="mono-label block text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)]"
        >
          Subject <span className="text-[color:var(--accent-pop)]">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          name="subject"
          placeholder="Project inquiry, freelance, or collaboration"
          required
          maxLength={160}
          value={form.subject}
          onChange={(event) => updateField("subject", event.target.value)}
          className="comic-input"
        />
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="contact-message"
          className="mono-label block text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)]"
        >
          Message <span className="text-[color:var(--accent-pop)]">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          placeholder="Tell me a little about what you're building..."
          rows={5}
          required
          minLength={10}
          maxLength={3000}
          value={form.message}
          onChange={(event) => updateField("message", event.target.value)}
          className="comic-input resize-y"
        />
      </div>

      {status === "success" ? (
        <div
          role="status"
          aria-live="polite"
          className="flex items-start gap-3 border-[3px] border-[color:var(--accent-border)] bg-[color:var(--accent-main)] p-4 text-[color:var(--accent-ink)] shadow-[5px_5px_0_var(--shadow-accent)]"
        >
          <FiCheckCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
          <div className="min-w-0">
            <p className="mono-label text-xs font-bold uppercase tracking-[0.14em]">
              Message Sent
            </p>
            <p className="mt-1 text-sm font-medium">
              Thanks for reaching out! Redirecting you to the confirmation page...
            </p>
          </div>
        </div>
      ) : null}

      {status === "error" ? (
        <div
          role="alert"
          aria-live="assertive"
          className="flex items-start gap-3 border-[3px] border-[color:var(--accent-pop)] bg-[color:var(--card-alt)] p-4 text-sm font-bold text-[color:var(--text-main)] shadow-[5px_5px_0_var(--shadow-accent)]"
        >
          <FiAlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[color:var(--accent-pop)]" aria-hidden="true" />
          <span>{errorMessage}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "loading"}
        className="comic-button w-full justify-center disabled:cursor-not-allowed disabled:opacity-75"
      >
        {status === "loading" ? (
          <FiLoader className="animate-spin" aria-hidden="true" />
        ) : (
          <FiSend aria-hidden="true" />
        )}
        {status === "loading" ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
}

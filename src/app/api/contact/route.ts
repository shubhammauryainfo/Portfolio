import nodemailer from "nodemailer";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  _hp_check?: unknown; // Honeypot field (avoid common autofill names like "website")
  startedAt?: unknown; // Client mount timestamp (ms)
};

type ValidatedContact = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

const DISPLAY_EMAIL = "developer.shubhaminfo@gmail.com";
const SITE_URL = "https://shubhammaurya.tech";

// Sliding-window in-memory rate limits (best-effort per runtime instance).
const IP_WINDOW_MS = 15 * 60 * 1000;
const IP_MAX_REQUESTS = 5;
const AUTOREPLY_COOLDOWN_MS = 2 * 60 * 1000;
const MIN_SUBMIT_DELAY_MS = 500;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const ipRequests = new Map<string, number[]>();
const autoReplySentAt = new Map<string, number>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string, now: number): { limited: boolean; retryAfterSec: number } {
  const recent = (ipRequests.get(ip) || []).filter((ts) => now - ts < IP_WINDOW_MS);

  if (recent.length >= IP_MAX_REQUESTS) {
    const oldest = recent[0];
    const retryAfterSec = Math.max(1, Math.ceil((IP_WINDOW_MS - (now - oldest)) / 1000));
    ipRequests.set(ip, recent);
    return { limited: true, retryAfterSec };
  }

  recent.push(now);
  ipRequests.set(ip, recent);

  // Light periodic cleanup to prevent unbounded growth.
  if (ipRequests.size > 500) {
    for (const [key, timestamps] of ipRequests.entries()) {
      const alive = timestamps.filter((ts) => now - ts < IP_WINDOW_MS);
      if (alive.length === 0) {
        ipRequests.delete(key);
      } else {
        ipRequests.set(key, alive);
      }
    }
  }

  return { limited: false, retryAfterSec: 0 };
}

function shouldSendAutoReply(email: string, now: number): boolean {
  const normalized = email.toLowerCase();
  const lastSent = autoReplySentAt.get(normalized);
  if (lastSent && now - lastSent < AUTOREPLY_COOLDOWN_MS) {
    return false;
  }
  autoReplySentAt.set(normalized, now);

  if (autoReplySentAt.size > 500) {
    for (const [key, ts] of autoReplySentAt.entries()) {
      if (now - ts >= AUTOREPLY_COOLDOWN_MS) {
        autoReplySentAt.delete(key);
      }
    }
  }

  return true;
}

function cleanSingleLine(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }
  return value
    .replace(/[\r\n]+/g, " ")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function cleanMultiline(value: unknown, maxLength: number): string {
  if (typeof value !== "string") {
    return "";
  }
  return value
    .replace(/\r\n/g, "\n")
    .replace(/[<>]/g, "")
    .trim()
    .slice(0, maxLength);
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildOwnerEmail(payload: ValidatedContact): string {
  const name = escapeHtml(payload.name);
  const email = escapeHtml(payload.email);
  const subject = escapeHtml(payload.subject);
  const message = escapeHtml(payload.message).replace(/\n/g, "<br />");

  return `
    <div style="margin:0;background:#101010;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#f5f1d8;">
      <div style="max-width:680px;margin:0 auto;border:4px solid #111111;background:linear-gradient(180deg,#fff3b0 0%,#ffffff 100%);box-shadow:12px 12px 0 #000000;">
        <div style="padding:24px 24px 12px;">
          <div style="display:inline-block;padding:8px 14px;background:#ffd400;border:3px solid #111111;color:#111111;font-size:12px;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;box-shadow:4px 4px 0 #000000;">
            New Portfolio Message
          </div>
          <h1 style="margin:18px 0 10px;color:#111111;font-size:30px;line-height:1.1;text-transform:uppercase;">
            Someone reached out from your portfolio
          </h1>
        </div>
        <div style="padding:12px 24px 24px;">
          <div style="border:4px solid #111111;background:#ffffff;padding:18px;box-shadow:8px 8px 0 #000000;">
            <p style="margin:0 0 10px;color:#111111;font-size:14px;"><strong>Name:</strong> ${name}</p>
            <p style="margin:0 0 10px;color:#111111;font-size:14px;"><strong>Email:</strong> ${email}</p>
            <p style="margin:0 0 10px;color:#111111;font-size:14px;"><strong>Subject:</strong> ${subject}</p>
            <div style="margin-top:16px;border-top:2px solid #111111;padding-top:16px;">
              <p style="margin:0 0 8px;color:#111111;font-size:13px;font-weight:700;text-transform:uppercase;letter-spacing:0.12em;">Message</p>
              <p style="margin:0;color:#2f2f2f;font-size:15px;line-height:1.75;">${message}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function buildUserEmail(payload: ValidatedContact): string {
  const name = escapeHtml(payload.name);
  const subject = escapeHtml(payload.subject);

  return `
    <div style="margin:0;background:#111111;padding:32px 16px;font-family:Arial,Helvetica,sans-serif;color:#f5f1d8;">
      <div style="max-width:680px;margin:0 auto;border:4px solid #111111;background:linear-gradient(180deg,#1c1c1c 0%,#262626 100%);box-shadow:12px 12px 0 #000000;">
        <div style="padding:28px 24px;background:linear-gradient(135deg,#e63946 0%,#ff9234 35%,#ffd400 75%,#2196f3 100%);border-bottom:4px solid #111111;">
          <div style="display:inline-block;padding:8px 14px;background:#111111;border:3px solid #111111;color:#f7f1d6;font-size:12px;font-weight:800;letter-spacing:0.18em;text-transform:uppercase;">
            Thanks For Reaching Out
          </div>
          <h1 style="margin:18px 0 8px;color:#111111;font-size:30px;line-height:1.05;text-transform:uppercase;">
            Message received, ${name}
          </h1>
          <p style="margin:0;color:#1c1c1c;font-size:15px;line-height:1.7;font-weight:700;">
            Your note about &ldquo;${subject}&rdquo; is safely in my inbox.
          </p>
        </div>
        <div style="padding:24px;">
          <div style="border:4px solid #f5d10d;background:#181818;padding:20px;box-shadow:8px 8px 0 #000000;">
            <p style="margin:0 0 12px;color:#f6f1d6;font-size:15px;line-height:1.75;">
              I appreciate you reaching out through my portfolio. I&apos;ll review your message and get back to you as soon as possible.
            </p>
            <p style="margin:0;color:#e7ddb8;font-size:14px;line-height:1.75;">
              In the meantime, feel free to reply directly to <a href="mailto:${DISPLAY_EMAIL}" style="color:#ffd400;">${DISPLAY_EMAIL}</a>.
            </p>
          </div>
          <div style="margin-top:20px;padding:16px;border:3px solid #111111;background:#fff3b0;color:#111111;">
            <p style="margin:0;font-size:14px;line-height:1.7;">
              <strong>Shubham Maurya</strong><br />
              Full-Stack Developer · Mumbai, India<br />
              <a href="${SITE_URL}" style="color:#111111;font-weight:700;">shubhammaurya.tech</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}

export async function POST(request: Request) {
  const now = Date.now();
  const ip = getClientIp(request);

  const rate = isRateLimited(ip, now);
  if (rate.limited) {
    return NextResponse.json(
      { error: "Too many messages sent. Please wait a few minutes and try again." },
      {
        status: 429,
        headers: { "Retry-After": String(rate.retryAfterSec) }
      }
    );
  }

  let body: ContactPayload;
  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  // Honeypot triggered — log and pretend success to deter bots.
  if (typeof body._hp_check === "string" && body._hp_check.trim().length > 0) {
    console.warn("[contact] Submission skipped: honeypot triggered");
    return NextResponse.json({ success: true, autoReplySent: false });
  }

  // Too-fast submission heuristic (bots posting instantly).
  if (typeof body.startedAt === "number" && body.startedAt > 0) {
    const elapsed = now - body.startedAt;
    if (elapsed >= 0 && elapsed < MIN_SUBMIT_DELAY_MS) {
      console.warn(`[contact] Submission skipped: submitted too quickly (${elapsed}ms)`);
      return NextResponse.json(
        { error: "Please wait a moment before submitting the form." },
        { status: 400 }
      );
    }
  }

  const payload: ValidatedContact = {
    name: cleanSingleLine(body.name, 100),
    email: cleanSingleLine(body.email, 150),
    subject: cleanSingleLine(body.subject, 160),
    message: cleanMultiline(body.message, 3000)
  };

  if (!payload.name || !payload.email || !payload.subject || !payload.message) {
    return NextResponse.json({ error: "Please fill out all required fields." }, { status: 400 });
  }

  if (!EMAIL_REGEX.test(payload.email)) {
    return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  }

  if (payload.message.length < 10) {
    return NextResponse.json(
      { error: "Please write a slightly longer message (at least 10 characters)." },
      { status: 400 }
    );
  }

  const senderEmail = process.env.EMAIL_USER?.trim();
  const senderPassword = process.env.EMAIL_PASS?.replace(/\s+/g, "");
  const ownerInboxEmail = (
    process.env.CONTACT_INBOX_EMAIL || "shubhammaurya8828@gmail.com"
  ).trim();

  if (!senderEmail || !senderPassword) {
    console.error("[contact] Missing EMAIL_USER or EMAIL_PASS environment variable");
    return NextResponse.json(
      { error: "Email service is temporarily unavailable. Please email directly." },
      { status: 500 }
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: senderEmail,
        pass: senderPassword
      }
    });

    // 1. Always deliver the inquiry details to your inbox first.
    const ownerInfo = await transporter.sendMail({
      from: `"Shubham Maurya Portfolio" <${senderEmail}>`,
      to: ownerInboxEmail,
      replyTo: payload.email,
      subject: `Portfolio inquiry from ${payload.name}: ${payload.subject}`,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\nSubject: ${payload.subject}\n\n${payload.message}`,
      html: buildOwnerEmail(payload)
    });
    console.info("[contact] Owner email sent:", ownerInfo.accepted, ownerInfo.messageId);

    // 2. Send a thank-you email back to the person who submitted the form.
    let autoReplySent = false;
    if (shouldSendAutoReply(payload.email, now)) {
      try {
        const replyInfo = await transporter.sendMail({
          from: `"Shubham Maurya" <${senderEmail}>`,
          to: payload.email,
          replyTo: DISPLAY_EMAIL,
          subject: "Thanks for reaching out to Shubham Maurya",
          text: `Hi ${payload.name},\n\nThanks for reaching out through my portfolio. I received your message about "${payload.subject}" and will get back to you soon.\n\nYou can also reach me directly at ${DISPLAY_EMAIL}.\n\nBest,\nShubham Maurya`,
          html: buildUserEmail(payload)
        });
        console.info("[contact] Auto-reply sent:", replyInfo.accepted, replyInfo.messageId);
        autoReplySent = true;
      } catch (autoReplyError) {
        console.error("[contact] Auto-reply error:", autoReplyError);
      }
    } else {
      console.info("[contact] Auto-reply skipped (cooldown active) for:", payload.email);
    }

    return NextResponse.json({ success: true, autoReplySent });
  } catch (error) {
    console.error("[contact] Owner email error:", error);
    return NextResponse.json(
      { error: "Your message could not be sent right now. Please try again in a moment." },
      { status: 500 }
    );
  }
}

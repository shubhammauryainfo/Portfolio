import Link from "next/link";
import type { Metadata } from "next";
import { FiArrowLeft, FiCheckCircle } from "react-icons/fi";
import { ThemeToggle } from "@/components/theme-toggle";

export const metadata: Metadata = {
  title: "Thank You",
  description: "Confirmation page for portfolio contact form submissions.",
  robots: {
    index: false,
    follow: false
  }
};

export default function ThankYouPage() {
  return (
    <main className="section-shell flex min-h-screen flex-col items-center justify-center py-16">
      <div className="fixed right-4 top-4 z-40">
        <ThemeToggle />
      </div>
      <section className="brutal-card-static max-w-2xl space-y-6 p-8 text-center sm:p-12">
        <div className="mx-auto inline-flex h-20 w-20 items-center justify-center border-4 border-[color:var(--accent-border)] bg-[color:var(--accent-main)] text-4xl text-[color:var(--accent-ink)] shadow-[6px_6px_0_var(--shadow-accent)]">
          <FiCheckCircle aria-hidden="true" />
        </div>
        <div className="space-y-3">
          <p className="section-kicker">Message Sent</p>
          <h1 className="section-title">Thank You</h1>
          <p className="soft-text">
            Your message has been delivered successfully. I&apos;ll review it and get back to you soon—and if this is your first message recently, a confirmation email should already be on its way.
          </p>
        </div>
        <Link href="/" className="comic-button-outline">
          <FiArrowLeft aria-hidden="true" />
          Back to Home
        </Link>
      </section>
    </main>
  );
}

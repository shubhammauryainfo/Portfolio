import Link from "next/link";
import { FiArrowLeft, FiCompass } from "react-icons/fi";
import { ThemeToggle } from "@/components/theme-toggle";

export default function NotFound() {
  return (
    <main className="section-shell flex min-h-screen flex-col items-center justify-center py-16">
      <div className="fixed right-4 top-4 z-40">
        <ThemeToggle />
      </div>
      <section className="brutal-card-static max-w-xl space-y-6 p-8 text-center sm:p-12">
        <div className="mx-auto inline-flex h-20 w-20 items-center justify-center border-4 border-[color:var(--accent-border)] bg-[color:var(--accent-pop)] text-4xl text-white shadow-[6px_6px_0_var(--shadow-accent)]">
          <FiCompass aria-hidden="true" />
        </div>
        <div className="space-y-3">
          <p className="section-kicker">Error 404</p>
          <h1 className="section-title">Page Not Found</h1>
          <p className="soft-text">
            That route doesn&apos;t exist on this portfolio. Head back to the home page to explore projects and skills.
          </p>
        </div>
        <Link href="/" className="comic-button">
          <FiArrowLeft aria-hidden="true" />
          Back to Home
        </Link>
      </section>
    </main>
  );
}

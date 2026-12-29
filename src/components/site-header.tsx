"use client";

import { useEffect, useRef, useState } from "react";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import { ThemeToggle } from "@/components/theme-toggle";
import { siteConfig } from "@/data/portfolio";

type NavLink = {
  id: string;
  href: string;
  label: string;
};

const links: NavLink[] = [
  { id: "hero", href: "#hero", label: "Home" },
  { id: "about", href: "#about", label: "About" },
  { id: "skills", href: "#skills", label: "Skills" },
  { id: "projects", href: "#projects", label: "Projects" },
  { id: "experience", href: "#experience", label: "Experience" },
  { id: "contact", href: "#contact", label: "Contact" }
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState("hero");
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = links
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) {
      return;
    }

    let rafId: number | null = null;

    const updateActiveSection = () => {
      rafId = null;
      const headerHeight = headerRef.current?.offsetHeight ?? 72;
      const probeY = window.scrollY + headerHeight + window.innerHeight * 0.2;

      // If scrolled to the very bottom of the page, always highlight the last section.
      const nearBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 24;

      if (nearBottom) {
        setActiveId(sections[sections.length - 1].id);
        return;
      }

      let current = sections[0].id;
      for (const section of sections) {
        const top = section.getBoundingClientRect().top + window.scrollY;
        if (top <= probeY) {
          current = section.id;
        }
      }

      setActiveId(current);
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-40 border-b-4 border-[color:var(--ink-strong)] bg-[color:var(--header-bg)] backdrop-blur-md"
    >
      <div className="section-shell flex items-center justify-between gap-3 py-3 sm:py-3.5">
        <a
          href="#hero"
          className="shrink-0 whitespace-nowrap text-xl leading-none normal-case text-[color:var(--text-main)] drop-shadow-[2px_2px_0_var(--accent-main)] sm:text-2xl"
          style={{ fontFamily: "var(--font-logo)" }}
        >
          {"<"}Shubham {"/>"}
        </a>

        <nav aria-label="Main navigation" className="hidden items-center gap-1 lg:flex">
          {links.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.id}
                href={link.href}
                aria-current={isActive ? "true" : undefined}
                className={`mono-label border-2 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.12em] transition ${
                  isActive
                    ? "border-[color:var(--accent-border)] bg-[color:var(--accent-main)] text-[color:var(--accent-ink)] shadow-[3px_3px_0_var(--shadow-accent)]"
                    : "border-transparent text-[color:var(--text-soft)] hover:border-[color:var(--ink-strong)] hover:bg-[color:var(--panel-main)] hover:text-[color:var(--text-main)]"
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={siteConfig.resumePath}
            download={siteConfig.resumeFileName}
            className="mono-label hidden h-10 items-center gap-1.5 border-[3px] border-[color:var(--accent-border)] bg-[color:var(--accent-main)] px-3 text-xs font-bold uppercase tracking-[0.1em] text-[color:var(--accent-ink)] shadow-[4px_4px_0_var(--shadow-accent)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 sm:inline-flex"
          >
            <FiDownload className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Resume</span>
          </a>
          <ThemeToggle />
          <button
            type="button"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--panel-main)] text-[color:var(--text-main)] shadow-[4px_4px_0_var(--shadow-accent)] lg:hidden"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <FiX className="h-5 w-5" aria-hidden="true" /> : <FiMenu className="h-5 w-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {open ? (
        <div
          id="mobile-nav"
          className="border-t-4 border-[color:var(--ink-strong)] bg-[color:var(--panel-main)] lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="section-shell flex flex-col gap-2.5 py-4">
            {links.map((link) => {
              const isActive = activeId === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  aria-current={isActive ? "true" : undefined}
                  onClick={() => setOpen(false)}
                  className={`mono-label border-[3px] px-4 py-3 text-sm font-bold uppercase tracking-[0.12em] transition ${
                    isActive
                      ? "border-[color:var(--accent-border)] bg-[color:var(--accent-main)] text-[color:var(--accent-ink)] shadow-[4px_4px_0_var(--shadow-accent)]"
                      : "border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] text-[color:var(--text-main)] shadow-[4px_4px_0_var(--shadow-accent)]"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={siteConfig.resumePath}
              download={siteConfig.resumeFileName}
              onClick={() => setOpen(false)}
              className="comic-button mt-1 w-full justify-center"
            >
              <FiDownload aria-hidden="true" />
              Download Resume
            </a>
          </nav>
        </div>
      ) : null}
    </header>
  );
}

"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  FiArrowUpRight,
  FiExternalLink,
  FiGithub,
  FiLock,
  FiMapPin,
  FiX
} from "react-icons/fi";
import type { Project, ProjectCategory } from "@/data/portfolio";
import { projectCategories } from "@/data/portfolio";

type ProjectsSectionProps = {
  projects: Project[];
};

function ProjectPreview({ project }: { project: Project }) {
  if (project.image) {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b-4 border-[color:var(--ink-strong)] bg-[color:var(--panel-main)]">
        <Image
          src={project.image}
          alt={`${project.name} screenshot`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
      </div>
    );
  }

  const isLogin = Boolean(project.requiresLogin);

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b-4 border-[color:var(--ink-strong)] p-5 ${
        isLogin
          ? "bg-[linear-gradient(135deg,#ffd400_0%,#ff9234_55%,#ff5d73_100%)]"
          : "bg-[linear-gradient(135deg,#3aa8ff_0%,#5eead4_55%,#ffd400_100%)]"
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(#111 1px, transparent 1px), linear-gradient(90deg, #111 1px, transparent 1px)",
          backgroundSize: "24px 24px"
        }}
      />
      <div className="relative flex items-center justify-between gap-2">
        <span className="mono-label inline-flex items-center gap-1.5 border-2 border-[#111111] bg-[#111111] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#ffd400]">
          {isLogin ? <FiLock aria-hidden="true" /> : <FiMapPin aria-hidden="true" />}
          {isLogin ? "Auth Dashboard" : "Interactive Map App"}
        </span>
        {project.date ? (
          <span className="mono-label border-2 border-[#111111] bg-white px-2 py-0.5 text-[10px] font-bold uppercase text-[#111111]">
            {project.date}
          </span>
        ) : null}
      </div>
      <div className="relative space-y-1.5 border-[3px] border-[#111111] bg-white/95 p-3 shadow-[5px_5px_0_#111111]">
        <p className="font-heading text-lg font-black uppercase leading-tight text-[#111111]">
          {project.name}
        </p>
        <p className="mono-label text-[11px] font-bold uppercase tracking-[0.08em] text-[#333333]">
          {isLogin ? "Preview screenshot slot · Login protected" : "Preview screenshot slot · Add image"}
        </p>
      </div>
    </div>
  );
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>("All");
  const [selected, setSelected] = useState<Project | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  useEffect(() => {
    if (!selected) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelected(null);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      lastTriggerRef.current?.focus();
    };
  }, [selected]);

  return (
    <div className="mt-10 space-y-8">
      {/* Category filter tabs */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap justify-center gap-2.5 sm:gap-3"
      >
        {projectCategories.map((category) => {
          const isActive = activeCategory === category;
          const count =
            category === "All"
              ? projects.length
              : projects.filter((project) => project.category === category).length;

          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={`mono-label inline-flex min-h-[44px] items-center gap-2 border-[3px] px-4 py-2 text-xs font-bold uppercase tracking-[0.12em] transition ${
                isActive
                  ? "border-[color:var(--accent-border)] bg-[color:var(--accent-main)] text-[color:var(--accent-ink)] shadow-[5px_5px_0_var(--shadow-accent)]"
                  : "border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] text-[color:var(--text-main)] shadow-[4px_4px_0_var(--shadow-accent)] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[color:var(--panel-main)]"
              }`}
            >
              <span>{category}</span>
              <span
                className={`border px-1.5 py-0.5 text-[10px] ${
                  isActive
                    ? "border-[#111111] bg-[#111111] text-[color:var(--accent-main)]"
                    : "border-[color:var(--ink-strong)] bg-[color:var(--panel-main)] text-[color:var(--text-main)]"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Project cards grid */}
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredProjects.map((project) => (
          <article
            key={project.slug}
            className="brutal-card group flex flex-col overflow-hidden"
          >
            <div className="relative">
              <ProjectPreview project={project} />
              {project.badge ? (
                <span className="mono-label absolute left-3 top-3 border-2 border-[#111111] bg-[#ffd400] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#111111] shadow-[3px_3px_0_#111111]">
                  {project.badge}
                </span>
              ) : null}
            </div>

            <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
              <div className="flex items-start gap-3">
                {project.icon ? (
                  <Image
                    src={project.icon}
                    alt={`${project.name} logo`}
                    width={48}
                    height={48}
                    className="h-12 w-12 shrink-0 border-[3px] border-[color:var(--ink-strong)] bg-white object-cover"
                  />
                ) : null}
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-bold leading-tight text-[color:var(--text-main)] sm:text-xl">
                      {project.name}
                    </h3>
                  </div>
                  <p className="mono-label text-[11px] font-bold uppercase tracking-[0.1em] text-[color:var(--accent-pop)]">
                    {project.tagline}
                  </p>
                  {project.date && project.image ? (
                    <p className="mono-label text-[11px] text-[color:var(--text-soft)]">
                      {project.date}
                    </p>
                  ) : null}
                </div>
              </div>

              <p className="text-sm leading-6 text-[color:var(--text-soft)]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.stack.slice(0, 5).map((tech) => (
                  <span key={tech} className="comic-chip">
                    {tech}
                  </span>
                ))}
                {project.stack.length > 5 ? (
                  <span className="comic-chip bg-[color:var(--panel-main)]">
                    +{project.stack.length - 5}
                  </span>
                ) : null}
              </div>

              <div className="mt-auto flex flex-wrap items-center gap-2.5 border-t-2 border-[color:var(--ink-strong)]/20 pt-4">
                <a
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mono-label inline-flex min-h-[40px] items-center gap-1.5 border-2 border-[color:var(--accent-border)] bg-[color:var(--accent-main)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[color:var(--accent-ink)] shadow-[3px_3px_0_var(--shadow-accent)] transition hover:-translate-x-0.5 hover:-translate-y-0.5"
                >
                  Live Demo
                  <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={(event) => {
                    lastTriggerRef.current = event.currentTarget;
                    setSelected(project);
                  }}
                  className="mono-label inline-flex min-h-[40px] items-center gap-1.5 border-2 border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] px-3 py-1.5 text-xs font-bold uppercase tracking-[0.1em] text-[color:var(--text-main)] shadow-[3px_3px_0_var(--shadow-accent)] transition hover:-translate-x-0.5 hover:-translate-y-0.5 hover:bg-[color:var(--panel-main)]"
                >
                  Details
                  <FiArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Case-study modal */}
      {selected ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="brutal-card-static relative max-h-[90vh] w-full max-w-2xl overflow-y-auto p-5 sm:p-8"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => setSelected(null)}
              aria-label="Close project details"
              className="comic-icon-button absolute right-4 top-4 h-10 w-10"
            >
              <FiX className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="space-y-5 pr-12">
              <div className="flex flex-wrap items-center gap-2">
                <span className="section-kicker">{selected.category}</span>
                {selected.date ? (
                  <span className="comic-chip">{selected.date}</span>
                ) : null}
                {selected.requiresLogin ? (
                  <span className="comic-chip bg-[color:var(--accent-pop)] text-white">
                    <FiLock className="h-3 w-3" aria-hidden="true" />
                    Login Required
                  </span>
                ) : null}
              </div>

              <div>
                <h3
                  id="project-modal-title"
                  className="font-heading text-2xl font-black uppercase text-[color:var(--text-main)] sm:text-3xl"
                >
                  {selected.name}
                </h3>
                <p className="mono-label mt-1 text-xs font-bold uppercase tracking-[0.14em] text-[color:var(--accent-pop)]">
                  {selected.tagline}
                </p>
              </div>
            </div>

            {selected.image ? (
              <div className="relative mt-5 aspect-[16/9] w-full overflow-hidden border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--panel-main)]">
                <Image
                  src={selected.image}
                  alt={`${selected.name} preview`}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>
            ) : null}

            <p className="mt-5 soft-text">{selected.description}</p>

            <div className="mt-5 space-y-2">
              <p className="mono-label text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--text-main)]">
                Key Engineering Highlights
              </p>
              <ul className="space-y-2 border-l-4 border-[color:var(--accent-main)] pl-4">
                {selected.highlights.map((bullet) => (
                  <li key={bullet} className="text-sm leading-6 text-[color:var(--text-soft)]">
                    {bullet}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 space-y-2">
              <p className="mono-label text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--text-main)]">
                Tech Stack
              </p>
              <div className="flex flex-wrap gap-2">
                {selected.stack.map((tech) => (
                  <span key={tech} className="comic-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t-[3px] border-[color:var(--ink-strong)] pt-5">
              <a
                href={selected.href}
                target="_blank"
                rel="noreferrer"
                className="comic-button"
              >
                Visit Live Project
                <FiExternalLink aria-hidden="true" />
              </a>
              {selected.githubUrl ? (
                <a
                  href={selected.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="comic-button-outline"
                >
                  <FiGithub aria-hidden="true" />
                  View GitHub Profile
                </a>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

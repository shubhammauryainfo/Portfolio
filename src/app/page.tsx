import Image from "next/image";
import type { IconType } from "react-icons";
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiDownload,
  FiExternalLink,
  FiMail,
  FiMapPin,
  FiUsers,
  FiZap
} from "react-icons/fi";
import { BackToTop } from "@/components/back-to-top";
import { ContactForm } from "@/components/contact-form";
import { EmailCopyButton } from "@/components/email-copy-button";
import { ProjectsSection } from "@/components/projects-section";
import { SiteHeader } from "@/components/site-header";
import { SkillIcon } from "@/components/skill-icon";
import {
  aboutContent,
  certifications,
  contactHighlights,
  coreConcepts,
  education,
  experiences,
  footerText,
  heroContent,
  heroStats,
  interests,
  leadership,
  marqueeItems,
  projects,
  siteConfig,
  skillCategories,
  socialLinks,
  testimonials,
  tools
} from "@/data/portfolio";

type SectionHeadingProps = {
  id: string;
  kicker: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

function SectionHeading({
  id,
  kicker,
  title,
  description,
  align = "left"
}: SectionHeadingProps) {
  const alignment = align === "center" ? "items-center text-center" : "items-start";

  return (
    <div className={`flex flex-col gap-3.5 ${alignment}`}>
      <span className="section-kicker">{kicker}</span>
      <h2 id={id} className="section-title">
        {title}
      </h2>
      {description ? <p className="max-w-2xl soft-text">{description}</p> : null}
    </div>
  );
}

function IconLink({
  href,
  label,
  Icon
}: {
  href: string;
  label: string;
  Icon: IconType;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      className="comic-icon-button"
    >
      <Icon aria-hidden="true" />
    </a>
  );
}

const accentClasses: Record<"main" | "cool" | "pop" | "alt", string> = {
  main: "bg-[color:var(--accent-main)] text-[color:var(--accent-ink)]",
  cool: "bg-[color:var(--accent-cool)] text-[#ffffff]",
  pop: "bg-[color:var(--accent-pop)] text-[#ffffff]",
  alt: "bg-[color:var(--accent-alt)] text-[#111111]"
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${siteConfig.siteUrl}/#person`,
      name: siteConfig.name,
      jobTitle: siteConfig.role,
      description: heroContent.description,
      image: `${siteConfig.siteUrl}/assets/images/portrait.webp`,
      url: siteConfig.siteUrl,
      email: `mailto:${siteConfig.displayEmail}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Mumbai",
        addressRegion: "Maharashtra",
        addressCountry: "IN"
      },
      knowsAbout: [
        "Full-Stack Web Development",
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "MongoDB",
        "PostgreSQL",
        "Redis",
        "Laravel",
        "REST APIs"
      ],
      sameAs: socialLinks.map((item) => item.href),
      alumniOf: [
        {
          "@type": "CollegeOrUniversity",
          name: "University of Mumbai"
        },
        {
          "@type": "CollegeOrUniversity",
          name: "Abhinav College of Arts, Science and Commerce"
        }
      ],
      worksFor: {
        "@type": "Organization",
        name: "Nexbytes Technologies",
        url: "https://nexbytes.in"
      }
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      name: `${siteConfig.name} | ${siteConfig.role}`,
      url: siteConfig.siteUrl,
      description: heroContent.description,
      inLanguage: "en-IN",
      author: {
        "@id": `${siteConfig.siteUrl}/#person`
      }
    }
  ]
};

export default function HomePage() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" className="pb-12">
        {/* Hero */}
        <section
          id="hero"
          aria-labelledby="hero-title"
          className="section-shell relative flex flex-col justify-center overflow-hidden pb-8 pt-4 sm:pb-10 sm:pt-5 lg:min-h-[calc(100dvh-4.5rem)] lg:py-6"
        >
          <div
            aria-hidden="true"
            className="absolute left-0 top-10 -z-10 hidden h-48 w-48 bg-[color:var(--accent-main)]/30 sm:block"
          />
          <div
            aria-hidden="true"
            className="absolute right-10 top-24 -z-10 hidden h-56 w-56 bg-[color:var(--accent-cool)]/18 sm:block"
          />

          <div className="grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:gap-10">
            <div className="space-y-5 text-center sm:space-y-5 lg:text-left" data-aos="fade-up">
              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <span className="section-kicker">{heroContent.badge}</span>
                <span className="mono-label inline-flex items-center gap-1.5 border-2 border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] text-[color:var(--text-main)] shadow-[3px_3px_0_var(--shadow-accent)]">
                  <span
                    aria-hidden="true"
                    className="inline-block h-2 w-2 rounded-full bg-emerald-500"
                  />
                  {siteConfig.availabilityLabel}
                </span>
              </div>

              <div className="space-y-3">
                <p className="mono-label text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--text-soft)] sm:text-sm">
                  {heroContent.greeting}
                </p>
                <h1
                  id="hero-title"
                  className="font-heading text-4xl font-black uppercase leading-[0.98] tracking-tight text-[color:var(--text-main)] sm:text-5xl lg:text-6xl xl:text-[4.25rem]"
                >
                  <span className="gradient-text">{heroContent.name}</span>
                </h1>
                <p className="mx-auto max-w-xl text-sm leading-6 text-[color:var(--text-soft)] sm:text-base sm:leading-7 lg:mx-0">
                  {heroContent.description}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
                <a href="#contact" className="comic-button">
                  <FiMail aria-hidden="true" />
                  Contact Me
                </a>
                <a href="#projects" className="comic-button-outline">
                  View Projects
                  <FiArrowRight aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.resumePath}
                  download={siteConfig.resumeFileName}
                  className="comic-button-dark"
                >
                  <FiDownload aria-hidden="true" />
                  Download Resume
                </a>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                {socialLinks.map((item) => (
                  <IconLink
                    key={item.label}
                    href={item.href}
                    label={item.label}
                    Icon={item.icon}
                  />
                ))}
                <EmailCopyButton email={siteConfig.displayEmail} compact />
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[290px] sm:max-w-[330px] lg:ml-auto lg:mr-0 lg:max-w-[340px] xl:max-w-[360px]" data-aos="fade-down">
              <div className="brutal-card-static relative overflow-hidden p-2.5 sm:p-3">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,212,0,0.22)_0%,transparent_48%,rgba(58,168,255,0.16)_100%)]"
                />
                <div className="relative flex flex-col gap-2.5">
                  <div className="flex items-center justify-between gap-2 border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-[color:var(--text-soft)]">
                    <span className="mono-label truncate">shubham-maurya.tsx</span>
                    <span className="mono-label shrink-0 border-2 border-[color:var(--accent-border)] bg-[color:var(--accent-main)] px-2 py-0.5 text-[10px] text-[color:var(--accent-ink)]">
                      online
                    </span>
                  </div>
                  <div className="relative overflow-hidden border-[3px] border-[color:var(--ink-strong)] bg-[linear-gradient(135deg,var(--accent-pop)_0%,var(--accent-alt)_38%,var(--accent-main)_72%,var(--accent-cool)_100%)] p-1">
                    <div className="relative aspect-[4/5] max-h-[48dvh] w-full overflow-hidden bg-[color:var(--card-alt)]">
                      <Image
                        src="/assets/images/portrait.webp"
                        alt="Portrait of Shubham Maurya"
                        fill
                        sizes="(max-width: 640px) 290px, (max-width: 1024px) 330px, 360px"
                        className="object-cover object-top"
                        priority
                      />
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--panel-main)] px-3 py-1.5 text-[11px]">
                    <span className="mono-label inline-flex items-center gap-1.5 font-bold text-[color:var(--text-main)]">
                      <FiMapPin className="h-3.5 w-3.5 text-[color:var(--accent-pop)]" aria-hidden="true" />
                      {siteConfig.location}
                    </span>
                    <span className="mono-label font-bold text-[color:var(--text-soft)]">
                      M.Sc. CS &apos;28
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-8 lg:grid-cols-4" data-aos="fade-up">
            {heroStats.map((stat) => (
              <div
                key={stat.label}
                className="brutal-card-static flex flex-col items-center justify-center px-3 py-3.5 text-center sm:px-4 sm:py-4"
              >
                <p className="font-heading text-2xl font-black text-[color:var(--text-main)] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mono-label mt-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[color:var(--text-soft)] sm:text-[11px]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Marquee ticker */}
        <div
          aria-hidden="true"
          className="marquee-wrapper overflow-hidden border-y-4 border-[color:var(--ink-strong)] bg-[color:var(--accent-main)] py-3 text-[color:var(--accent-ink)]"
        >
          <div className="marquee-track">
            {[...marqueeItems, ...marqueeItems].map((item, idx) => (
              <span
                key={`${item}-${idx}`}
                className="mono-label mx-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] sm:text-sm"
              >
                {item}
                <span className="inline-block h-2 w-2 border border-[#111111] bg-[#111111]" />
              </span>
            ))}
          </div>
        </div>

        {/* Things I Love */}
        <section
          id="things-i-love"
          aria-labelledby="interests-title"
          className="section-shell py-16 sm:py-20"
        >
          <SectionHeading
            id="interests-title"
            kicker="Focus Areas"
            title="What I Do"
            description="Combining design clarity, backend architecture, and practical iteration."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3" data-aos="fade-up">
            {interests.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="brutal-card p-6 sm:p-7">
                  <div className="mb-5 inline-flex h-14 w-14 items-center justify-center border-[3px] border-[color:var(--accent-border)] bg-[linear-gradient(135deg,var(--accent-pop)_0%,var(--accent-main)_75%)] text-2xl text-[color:var(--accent-ink)] shadow-[5px_5px_0_var(--shadow-accent)]">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3 className="text-xl font-bold text-[color:var(--text-main)] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 soft-text">{item.description}</p>
                </article>
              );
            })}
          </div>
        </section>

        {/* About */}
        <section
          id="about"
          aria-labelledby="about-title"
          className="section-shell py-16 sm:py-20"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-14" data-aos="fade-up">
            <div className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]">
              <div
                aria-hidden="true"
                className="absolute -left-3 -top-3 hidden h-24 w-24 border-4 border-[color:var(--accent-pop)] sm:block"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 hidden h-24 w-24 border-4 border-[color:var(--accent-cool)] sm:block"
              />
              <div className="brutal-card-static relative overflow-hidden p-2.5 transition-transform duration-300 hover:rotate-0 sm:p-3 lg:-rotate-1">
                <div className="mb-2.5 flex items-center justify-between gap-2 border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--panel-main)] px-3 py-1.5">
                  <span className="mono-label text-[11px] font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)]">
                    about.md
                  </span>
                  <span className="flex items-center gap-1" aria-hidden="true">
                    <span className="h-2.5 w-2.5 border-2 border-[color:var(--ink-strong)] bg-[color:var(--accent-pop)]" />
                    <span className="h-2.5 w-2.5 border-2 border-[color:var(--ink-strong)] bg-[color:var(--accent-main)]" />
                    <span className="h-2.5 w-2.5 border-2 border-[color:var(--ink-strong)] bg-[color:var(--accent-cool)]" />
                  </span>
                </div>
                <div className="relative overflow-hidden border-[3px] border-[color:var(--ink-strong)] bg-[linear-gradient(135deg,var(--accent-cool)_0%,var(--accent-main)_55%,var(--accent-pop)_100%)] p-1">
                  <div className="relative aspect-[4/5] w-full overflow-hidden bg-[color:var(--card-alt)]">
                    <Image
                      src="/assets/images/portrait2.webp"
                      alt="Shubham Maurya working portrait"
                      fill
                      sizes="(max-width: 640px) 300px, (max-width: 1024px) 340px, 360px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <div className="mt-2.5 flex items-center justify-between gap-2 border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] px-3 py-1.5">
                  <span className="mono-label truncate text-[10px] font-bold uppercase tracking-[0.1em] text-[color:var(--text-soft)]">
                    Co-Founder · Nexbytes
                  </span>
                  <span className="mono-label shrink-0 border-2 border-[color:var(--accent-border)] bg-[color:var(--accent-main)] px-2 py-0.5 text-[10px] font-bold uppercase text-[color:var(--accent-ink)]">
                    Since &apos;21
                  </span>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <SectionHeading
                id="about-title"
                kicker={aboutContent.eyebrow}
                title={aboutContent.title}
                description={aboutContent.intro}
              />
              <div className="space-y-4">
                {aboutContent.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="soft-text">
                    {paragraph}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={aboutContent.cta.href}
                  target="_blank"
                  rel="noreferrer"
                  className="comic-button-outline"
                >
                  {aboutContent.cta.label}
                  <FiExternalLink aria-hidden="true" />
                </a>
                <a
                  href={siteConfig.resumePath}
                  download={siteConfig.resumeFileName}
                  className="comic-button"
                >
                  <FiDownload aria-hidden="true" />
                  Download Resume
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Categorized Skills */}
        <section
          id="skills"
          aria-labelledby="skills-title"
          className="section-shell py-16 sm:py-20"
        >
          <SectionHeading
            id="skills-title"
            kicker="Tech Stack"
            title="Skills"
            description="Grouped by layer—from languages and frontend frameworks to backend APIs, databases, and cloud tools."
            align="center"
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2" data-aos="fade-up">
            {skillCategories.map((category) => (
              <div key={category.id} className="brutal-card-static flex flex-col gap-5 p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-2 border-b-[3px] border-[color:var(--ink-strong)] pb-4">
                  <div className="space-y-1">
                    <span
                      className={`mono-label inline-flex border-2 border-[color:var(--accent-border)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.14em] ${accentClasses[category.accent]}`}
                    >
                      {category.title}
                    </span>
                    <p className="pt-1 text-sm text-[color:var(--text-soft)]">
                      {category.description}
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {category.items.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center gap-2.5 border-2 border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] px-3 py-2.5 shadow-[3px_3px_0_var(--shadow-accent)] transition hover:-translate-x-0.5 hover:-translate-y-0.5"
                    >
                      <SkillIcon
                        name={skill.name}
                        image={skill.image}
                        iconKey={skill.iconKey}
                        size="sm"
                      />
                      <span className="truncate text-xs font-bold text-[color:var(--text-main)] sm:text-sm">
                        {skill.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Core concepts */}
          <div className="brutal-card-static mt-6 p-5 sm:p-6" data-aos="fade-up">
            <p className="mono-label mb-3 text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--text-main)]">
              Core Engineering Concepts
            </p>
            <div className="flex flex-wrap gap-2">
              {coreConcepts.map((concept) => (
                <span
                  key={concept}
                  className="comic-chip bg-[color:var(--panel-main)] px-3 py-1.5 text-xs"
                >
                  {concept}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Tools */}
        <section
          id="tools"
          aria-labelledby="tools-title"
          className="section-shell py-12 sm:py-16"
        >
          <SectionHeading
            id="tools-title"
            kicker="Daily Workflow"
            title="Tools"
            description="Editors, version control, design, and AI assistants in my everyday setup."
            align="center"
          />
          <div
            className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-7"
            data-aos="fade-up"
          >
            {tools.map((tool) => (
              <div
                key={tool.name}
                className="brutal-card flex flex-col items-center justify-center gap-3 px-3 py-5 text-center"
              >
                <SkillIcon
                  name={tool.name}
                  image={tool.image}
                  iconKey={tool.iconKey}
                  size="md"
                />
                <p className="mono-label text-[11px] font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)]">
                  {tool.name}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section
          id="projects"
          aria-labelledby="projects-title"
          className="section-shell py-16 sm:py-20"
        >
          <SectionHeading
            id="projects-title"
            kicker="Selected Work"
            title="Projects"
            description="Filter by category or open any card for architecture details, tech stack, and engineering highlights."
            align="center"
          />
          <ProjectsSection projects={projects} />
        </section>

        {/* Experience, Ventures & Education */}
        <section
          id="experience"
          aria-labelledby="experience-title"
          className="section-shell py-16 sm:py-20"
        >
          <SectionHeading
            id="experience-title"
            kicker="Journey"
            title="Experience & Education"
            description="Active venture leadership, client-facing internship work, academic background, and community involvement."
            align="center"
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-2" data-aos="fade-up">
            {/* Experience & Ventures column */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--accent-main)] text-lg text-[color:var(--accent-ink)] shadow-[4px_4px_0_var(--shadow-accent)]">
                  <FiBriefcase aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl font-black uppercase text-[color:var(--text-main)] sm:text-2xl">
                  Work & Ventures
                </h3>
              </div>

              <div className="space-y-5 border-l-4 border-[color:var(--ink-strong)] pl-5">
                {experiences.map((exp) => (
                  <article key={`${exp.organization}-${exp.role}`} className="brutal-card-static relative p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-6 h-4 w-4 border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--accent-main)]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`mono-label inline-flex items-center gap-1.5 border-2 border-[color:var(--accent-border)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] ${
                          exp.kind === "Venture"
                            ? "bg-[color:var(--accent-pop)] text-white"
                            : "bg-[color:var(--accent-cool)] text-white"
                        }`}
                      >
                        {exp.kind === "Venture" ? (
                          <FiZap className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <FiBriefcase className="h-3 w-3" aria-hidden="true" />
                        )}
                        {exp.kind === "Venture" ? "Ventures" : "Experience"}
                      </span>
                      <span className="mono-label text-xs font-bold text-[color:var(--text-soft)]">
                        {exp.period}
                      </span>
                    </div>

                    <h4 className="mt-3 text-lg font-bold text-[color:var(--text-main)] sm:text-xl">
                      {exp.role} · {exp.organization}
                    </h4>
                    {exp.location ? (
                      <p className="mono-label mt-0.5 inline-flex items-center gap-1 text-xs text-[color:var(--text-soft)]">
                        <FiMapPin className="h-3 w-3" aria-hidden="true" />
                        {exp.location}
                      </p>
                    ) : null}

                    <p className="mt-3 text-sm leading-6 text-[color:var(--text-soft)]">
                      {exp.summary}
                    </p>

                    {exp.highlights?.length ? (
                      <ul className="mt-3 space-y-1.5 border-l-2 border-[color:var(--accent-main)] pl-3">
                        {exp.highlights.map((bullet) => (
                          <li
                            key={bullet}
                            className="text-sm leading-6 text-[color:var(--text-soft)]"
                          >
                            {bullet}
                          </li>
                        ))}
                      </ul>
                    ) : null}

                    {exp.href ? (
                      <div className="mt-4">
                        <a
                          href={exp.href}
                          target="_blank"
                          rel="noreferrer"
                          className="mono-label inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)] underline decoration-2 underline-offset-4 hover:text-[color:var(--accent-pop)]"
                        >
                          Visit {exp.organization}
                          <FiExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>

            {/* Education column */}
            <div className="space-y-5">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex h-10 w-10 items-center justify-center border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--accent-cool)] text-lg text-white shadow-[4px_4px_0_var(--shadow-accent)]">
                  <FiBookOpen aria-hidden="true" />
                </span>
                <h3 className="font-heading text-xl font-black uppercase text-[color:var(--text-main)] sm:text-2xl">
                  Education
                </h3>
              </div>

              <div className="space-y-5 border-l-4 border-[color:var(--ink-strong)] pl-5">
                {education.map((edu) => (
                  <article key={edu.degree} className="brutal-card-static relative p-5 sm:p-6">
                    <span
                      aria-hidden="true"
                      className="absolute -left-[31px] top-6 h-4 w-4 border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--accent-cool)]"
                    />
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="mono-label border-2 border-[color:var(--accent-border)] bg-[color:var(--accent-main)] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-[color:var(--accent-ink)]">
                        {edu.detail}
                      </span>
                      <span className="mono-label text-xs font-bold text-[color:var(--text-soft)]">
                        {edu.period}
                      </span>
                    </div>
                    <h4 className="mt-3 text-lg font-bold text-[color:var(--text-main)] sm:text-xl">
                      {edu.degree}
                    </h4>
                    <p className="mt-1 text-sm text-[color:var(--text-soft)]">
                      {edu.institution}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Certifications & Leadership */}
          <div className="mt-8 grid gap-6 lg:grid-cols-[1.25fr_0.75fr]" data-aos="fade-up">
            <div className="brutal-card-static p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <FiAward className="h-5 w-5 text-[color:var(--accent-pop)]" aria-hidden="true" />
                <h3 className="mono-label text-sm font-bold uppercase tracking-[0.14em] text-[color:var(--text-main)]">
                  Certifications (Udemy)
                </h3>
              </div>
              <ul className="grid gap-3 sm:grid-cols-2">
                {certifications.map((cert) => (
                  <li
                    key={cert.title}
                    className="border-2 border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] p-3.5 shadow-[3px_3px_0_var(--shadow-accent)]"
                  >
                    <p className="text-sm font-bold leading-snug text-[color:var(--text-main)]">
                      {cert.title}
                    </p>
                    <p className="mono-label mt-1.5 text-[11px] text-[color:var(--text-soft)]">
                      {cert.issuer} · {cert.date}
                    </p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="brutal-card-static p-5 sm:p-6">
              <div className="mb-4 flex items-center gap-2.5">
                <FiUsers className="h-5 w-5 text-[color:var(--accent-cool)]" aria-hidden="true" />
                <h3 className="mono-label text-sm font-bold uppercase tracking-[0.14em] text-[color:var(--text-main)]">
                  Leadership & Activities
                </h3>
              </div>
              <ul className="space-y-3">
                {leadership.map((item) => (
                  <li
                    key={item.organization}
                    className="border-2 border-[color:var(--ink-strong)] bg-[color:var(--card-alt)] p-3.5 shadow-[3px_3px_0_var(--shadow-accent)]"
                  >
                    <p className="text-sm font-bold text-[color:var(--text-main)]">
                      {item.organization}
                    </p>
                    <p className="mt-1 text-sm text-[color:var(--text-soft)]">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section
          id="testimonials"
          aria-labelledby="testimonials-title"
          className="section-shell py-16 sm:py-20"
        >
          <SectionHeading
            id="testimonials-title"
            kicker="What They Think"
            title="Testimonials"
            description="Feedback from collaborators, clients, and peers I've worked with."
            align="center"
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2" data-aos="fade-up">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.name}
                className="brutal-card flex flex-col justify-between p-6 sm:p-7"
              >
                <p className="text-sm leading-7 text-[color:var(--text-soft)] sm:text-base sm:leading-8">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-4 border-t-2 border-[color:var(--ink-strong)]/20 pt-4">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={64}
                    height={64}
                    className="h-14 w-14 shrink-0 border-[3px] border-[color:var(--ink-strong)] object-cover"
                  />
                  <div className="min-w-0">
                    <h3 className="text-base font-bold text-[color:var(--text-main)]">
                      {testimonial.name}
                    </h3>
                    <p className="text-xs font-medium text-[color:var(--text-soft)] sm:text-sm">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          aria-labelledby="contact-title"
          className="section-shell py-16 sm:py-20"
        >
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]" data-aos="fade-up">
            <div className="space-y-5">
              <SectionHeading
                id="contact-title"
                kicker="What's Next"
                title="Get In Touch"
                description="Looking for a full-stack developer, building a product, or interested in collaborating? Reach out directly or drop a message."
              />

              <EmailCopyButton email={siteConfig.displayEmail} />

              <div className="grid gap-3.5">
                {contactHighlights.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="brutal-card-static flex items-start gap-4 p-4"
                    >
                      <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center border-[3px] border-[color:var(--ink-strong)] bg-[color:var(--accent-cool)] text-lg text-white shadow-[4px_4px_0_var(--shadow-accent)]">
                        <Icon aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="text-base font-bold text-[color:var(--text-main)]">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-sm leading-6 text-[color:var(--text-soft)]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="brutal-card-static p-5 sm:p-8">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Structured Footer */}
      <footer className="section-shell pt-4">
        <div className="border-t-4 border-[color:var(--ink-strong)] py-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            <div className="space-y-3">
              <p
                className="text-2xl leading-none normal-case text-[color:var(--text-main)] drop-shadow-[2px_2px_0_var(--accent-main)]"
                style={{ fontFamily: "var(--font-logo)" }}
              >
                {"<"}Shubham Maurya {"/>"}
              </p>
              <p className="text-sm text-[color:var(--text-soft)]">
                {siteConfig.role} · {siteConfig.location}
              </p>
              <EmailCopyButton email={siteConfig.displayEmail} compact />
            </div>

            <div className="space-y-3">
              <p className="mono-label text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--text-main)]">
                Quick Links
              </p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium text-[color:var(--text-soft)]">
                <a href="#about" className="hover:text-[color:var(--accent-pop)]">
                  About
                </a>
                <a href="#skills" className="hover:text-[color:var(--accent-pop)]">
                  Skills
                </a>
                <a href="#projects" className="hover:text-[color:var(--accent-pop)]">
                  Projects
                </a>
                <a href="#experience" className="hover:text-[color:var(--accent-pop)]">
                  Experience
                </a>
                <a href="#contact" className="hover:text-[color:var(--accent-pop)]">
                  Contact
                </a>
                <a
                  href="https://nexbytes.in"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[color:var(--accent-pop)]"
                >
                  Nexbytes
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <p className="mono-label text-xs font-bold uppercase tracking-[0.16em] text-[color:var(--text-main)]">
                Connect
              </p>
              <div className="flex flex-wrap gap-2.5">
                {socialLinks.map((item) => (
                  <IconLink
                    key={item.label}
                    href={item.href}
                    label={item.label}
                    Icon={item.icon}
                  />
                ))}
              </div>
              <a
                href={siteConfig.resumePath}
                download={siteConfig.resumeFileName}
                className="mono-label inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-[color:var(--text-main)] underline decoration-2 underline-offset-4 hover:text-[color:var(--accent-pop)]"
              >
                <FiDownload className="h-3.5 w-3.5" aria-hidden="true" />
                Download Resume
              </a>
            </div>
          </div>

          <div className="mono-label mt-8 flex flex-col items-center justify-between gap-2 border-t-2 border-[color:var(--ink-strong)]/20 pt-6 text-center text-xs text-[color:var(--text-soft)] sm:flex-row">
            <p>© {currentYear} {siteConfig.name}. All rights reserved.</p>
            <p>{footerText}</p>
          </div>
        </div>
      </footer>

      <BackToTop />
    </>
  );
}

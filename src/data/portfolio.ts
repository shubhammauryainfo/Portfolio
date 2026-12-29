import type { IconType } from "react-icons";
import {
  FiArrowRight,
  FiCode,
  FiCoffee,
  FiGithub,
  FiInstagram,
  FiLinkedin,
  FiMonitor,
  FiPenTool
} from "react-icons/fi";
import { FaFacebookF } from "react-icons/fa6";

export type SocialLink = {
  href: string;
  label: string;
  icon: IconType;
};

export type FeatureCard = {
  title: string;
  description: string;
  icon: IconType;
};

export type StatItem = {
  value: string;
  label: string;
};

export type SkillItem = {
  name: string;
  image?: string;
  iconKey?: string;
};

export type SkillCategory = {
  id: string;
  title: string;
  accent: "main" | "cool" | "pop" | "alt";
  description: string;
  items: SkillItem[];
};

export type ToolItem = {
  name: string;
  image?: string;
  iconKey?: string;
};

export type ProjectCategory = "All" | "Full-Stack" | "Client Work" | "Earlier Work";

export type Project = {
  slug: string;
  name: string;
  tagline: string;
  href: string;
  githubUrl?: string;
  date?: string;
  category: Exclude<ProjectCategory, "All">;
  featured?: boolean;
  requiresLogin?: boolean;
  badge?: string;
  stack: string[];
  description: string;
  highlights: string[];
  image?: string;
  icon?: string;
};

export type ExperienceItem = {
  role: string;
  organization: string;
  location?: string;
  period: string;
  status?: string;
  href?: string;
  kind: "Experience" | "Venture";
  summary: string;
  highlights?: string[];
};

export type EducationItem = {
  degree: string;
  institution: string;
  period: string;
  detail: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
};

export type LeadershipItem = {
  organization: string;
  description: string;
};

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  image: string;
};

export type ContactHighlight = {
  title: string;
  text: string;
  icon: IconType;
};

export const siteConfig = {
  name: "Shubham Maurya",
  role: "Full-Stack Developer",
  stackTagline: "MERN · Next.js · TypeScript · Laravel",
  location: "Mumbai, India",
  displayEmail: "developer.shubhaminfo@gmail.com",
  siteUrl: "https://shubhammaurya.tech",
  githubUrl: "https://github.com/shubhammauryainfo/",
  resumePath: "/Shubham_Maurya_Resume.pdf",
  resumeFileName: "Shubham_Maurya_Resume.pdf",
  availabilityLabel: "Open to opportunities"
};

export const socialLinks: SocialLink[] = [
  {
    href: "https://github.com/shubhammauryainfo/",
    label: "GitHub",
    icon: FiGithub
  },
  {
    href: "https://www.linkedin.com/in/shubham-maurya-17078a266/",
    label: "LinkedIn",
    icon: FiLinkedin
  },
  {
    href: "https://www.instagram.com/munda_thecoder",
    label: "Instagram",
    icon: FiInstagram
  },
  {
    href: "https://www.facebook.com/subham.maurya.902604/",
    label: "Facebook",
    icon: FaFacebookF
  }
];

export const heroContent = {
  badge: "Full-Stack Developer · Mumbai, India",
  greeting: "Namaste, I'm",
  name: "Shubham Maurya",
  description:
    "Full-stack developer building production-style web applications with the MERN stack, Next.js, TypeScript, Node.js, MongoDB, Redis, and Laravel. Co-Founder at Nexbytes Technologies and pursuing an M.Sc. in Computer Science at the University of Mumbai."
};

export const heroStats: StatItem[] = [
  { value: "20+", label: "Projects Built" },
  { value: "9.05/10", label: "B.Sc. CS CGPA" },
  { value: "50+", label: "Org Members Served" },
  { value: "2021", label: "Building Since" }
];

export const marqueeItems: string[] = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express.js",
  "MongoDB",
  "PostgreSQL",
  "Redis",
  "Laravel",
  "Spring Boot",
  "Azure Blob",
  "Cloudinary",
  "NextAuth.js"
];

export const interests: FeatureCard[] = [
  {
    title: "Designing",
    description:
      "Shaping bold, responsive interfaces that feel clear, intentional, and genuinely pleasant to use.",
    icon: FiPenTool
  },
  {
    title: "Engineering",
    description:
      "Building full-stack systems end to end—from REST APIs, auth flows, and job queues to clean UI components.",
    icon: FiCode
  },
  {
    title: "Shipping & Scaling",
    description:
      "Iterating after launch with cloud storage, CI/CD-style workflows, SEO fundamentals, and real user feedback.",
    icon: FiMonitor
  }
];

export const aboutContent = {
  eyebrow: "But who am I?",
  title: "About Me",
  intro: "From experimenting with templates in 2021 to shipping full-stack systems today.",
  paragraphs: [
    "I'm Shubham, a full-stack developer based in Mumbai, India. I enjoy working across the entire stack—turning complex requirements into fast, reliable web apps with Next.js, React, TypeScript, Node.js, MongoDB, Redis, and Laravel.",
    "Alongside building 20+ projects spanning deployment platforms, cloud file storage, OAuth/JWT authentication, and management dashboards, I completed a client-facing Web Developer internship at Sai Ashirwad Informatia.",
    "I'm currently pursuing my M.Sc. in Computer Science at the University of Mumbai after graduating with a 9.05/10 CGPA in B.Sc. CS. Outside coursework, I co-founded Nexbytes Technologies and volunteer with NSS and ABVP."
  ],
  cta: {
    href: "https://nexbytes.in",
    label: "Visit Nexbytes"
  }
};

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    accent: "main",
    description: "Core programming and query languages I write regularly.",
    items: [
      { name: "JavaScript", image: "/assets/images/skills/JS.svg" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "Python", image: "/assets/images/skills/Python.svg" },
      { name: "Java", iconKey: "java" },
      { name: "PHP", image: "/assets/images/skills/php.svg" },
      { name: "C++", image: "/assets/images/skills/c.svg" },
      { name: "SQL", image: "/assets/images/skills/sql.svg" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend",
    accent: "cool",
    description: "Modern frameworks and styling systems for responsive UIs.",
    items: [
      { name: "Next.js", image: "/assets/images/skills/Next.svg" },
      { name: "React", image: "/assets/images/skills/React.svg" },
      { name: "Tailwind CSS", image: "/assets/images/skills/Tailwind.svg" },
      { name: "HTML5", image: "/assets/images/skills/HTML.svg" },
      { name: "CSS3", image: "/assets/images/skills/CSS.svg" },
      { name: "Bootstrap", image: "/assets/images/skills/Bootstrap.svg" },
      { name: "EJS", image: "/assets/images/skills/EJS.svg" }
    ]
  },
  {
    id: "backend-db",
    title: "Backend & Databases",
    accent: "pop",
    description: "APIs, server frameworks, relational & NoSQL storage, and queues.",
    items: [
      { name: "Node.js", image: "/assets/images/skills/NodeJS.svg" },
      { name: "Express.js", image: "/assets/images/skills/express.svg" },
      { name: "Laravel", image: "/assets/images/skills/Laravel.svg" },
      { name: "Spring Boot", iconKey: "springboot" },
      { name: "Jigsaw", image: "/assets/images/skills/Jigsaw.svg" },
      { name: "MongoDB", image: "/assets/images/skills/MongoDB.svg" },
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "Redis", iconKey: "redis" }
    ]
  },
  {
    id: "cloud-auth",
    title: "Auth, Cloud & Workflow",
    accent: "alt",
    description: "Authentication, object storage, media delivery, and version control.",
    items: [
      { name: "NextAuth.js", iconKey: "shield" },
      { name: "OAuth & JWT", iconKey: "key" },
      { name: "Azure Blob", iconKey: "azure" },
      { name: "Cloudinary", iconKey: "cloudinary" },
      { name: "REST APIs", iconKey: "api" },
      { name: "Git", iconKey: "git" },
      { name: "Linux", image: "/assets/images/skills/tux.svg" }
    ]
  }
];

export const coreConcepts: string[] = [
  "REST API Design",
  "Authentication & Authorization (OAuth, JWT)",
  "CI/CD Pipelines",
  "Object-Oriented Programming",
  "Data Structures",
  "MVC Architecture",
  "Responsive Web Design"
];

export const tools: ToolItem[] = [
  { name: "VS Code", image: "/assets/images/tools/vscode.svg" },
  { name: "GitHub", image: "/assets/images/tools/github.svg" },
  { name: "Git", iconKey: "git" },
  { name: "Canva", image: "/assets/images/tools/canva.svg" },
  { name: "PyCharm", image: "/assets/images/tools/pycharm.svg" },
  { name: "ChatGPT", image: "/assets/images/tools/ChatGPT.svg" },
  { name: "Gemini", image: "/assets/images/tools/Gemini.svg" }
];

export const projects: Project[] = [
  {
    slug: "flickdesk",
    name: "FlickDesk",
    tagline: "Self-hosted deployment platform",
    href: "https://flickdesk.tech/",
    githubUrl: "https://github.com/shubhammauryainfo/",
    date: "Dec 2025 – Feb 2026",
    category: "Full-Stack",
    featured: true,
    badge: "Featured",
    stack: [
      "Next.js",
      "TypeScript",
      "Node.js",
      "NextAuth.js",
      "MongoDB",
      "Redis",
      "Azure Blob Storage"
    ],
    description:
      "A self-hosted deployment platform that deploys a GitHub repository in one click using Redis-backed background workers, Azure Blob artifact storage, and proxy-based subdomain previews.",
    highlights: [
      "One-click GitHub repo deployment: clones repository, installs dependencies, and generates build artifacts automatically.",
      "Asynchronous worker pipeline powered by Redis queues for distributed background builds.",
      "GitHub OAuth login and secure session management via NextAuth.js.",
      "Build artifact storage on Azure Blob Storage with proxy-based subdomain routing for live previews.",
      "Designed REST APIs and optimized MongoDB schemas with Mongoose."
    ],
    image: "/assets/images/projects/flickdesk.png",
    icon: "/assets/images/projects/fd.png"
  },
  {
    slug: "abvp-management",
    name: "ABVP Management Platform",
    tagline: "Student organization system",
    href: "https://abvp.nexbytes.in/dashboard",
    githubUrl: "https://github.com/shubhammauryainfo/",
    date: "Jun 2025 – Oct 2025",
    category: "Full-Stack",
    featured: true,
    requiresLogin: true,
    badge: "Login Required",
    stack: [
      "Next.js 15",
      "TypeScript",
      "Tailwind CSS",
      "NextAuth.js",
      "MongoDB",
      "Cloudinary"
    ],
    description:
      "A full-stack management suite built for a student organization covering members, events, campaigns, expenses, letters, feedback, blogs, and downloadable campaign creatives.",
    highlights: [
      "Unified modules for members, events, campaigns, expenses, official letters, feedback, and blogs.",
      "Authentication and secure admin workflows powered by NextAuth.js.",
      "Integrated Cloudinary media uploads with campaign frame previews and downloadable creatives.",
      "Responsive admin dashboard designed to streamline day-to-day operations."
    ],
    image: "/assets/images/projects/abvp.png",
    icon: "/assets/images/projects/abvp-logo.png"
  },
  {
    slug: "fleekfiles",
    name: "FleekFiles",
    tagline: "Cloud file management system",
    href: "https://fleek-files.vercel.app/",
    githubUrl: "https://github.com/shubhammauryainfo/",
    date: "Mar 2025 – Apr 2025",
    category: "Full-Stack",
    featured: true,
    badge: "Featured",
    stack: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "NextAuth.js",
      "MongoDB",
      "Tailwind CSS"
    ],
    description:
      "A secure cloud file management and sharing platform featuring OAuth + credentials auth, middleware route protection, FTP-based storage sharding, and admin activity logs.",
    highlights: [
      "Scalable platform for file upload, preview, editing, and metadata management.",
      "Google OAuth and credentials login with JWT sessions and middleware-based route protection.",
      "FTP-based storage sharding to distribute files and balance load.",
      "User activity logging (IP and device info) for admin-level oversight."
    ],
    image: "/assets/images/projects/ff.png",
    icon: "/assets/images/projects/ff-logo.png"
  },
  {
    slug: "hopon",
    name: "Hopon",
    tagline: "Location-based carpool platform",
    href: "https://hopon-eight.vercel.app/",
    githubUrl: "https://github.com/shubhammauryainfo/",
    date: "Apr 2025",
    category: "Full-Stack",
    featured: true,
    badge: "Interactive Map",
    stack: ["React", "react-simple-maps", "REST APIs"],
    description:
      "A responsive ride-sharing web app displaying available carpool rides across Maharashtra on an interactive, zoomable map with search, filters, and authenticated API integration.",
    highlights: [
      "Interactive, zoomable map of Maharashtra with hoverable ride markers.",
      "Search and filters by origin and destination.",
      "REST API integration with secure authentication headers."
    ],
    image: "/assets/images/projects/hp.png"
  },
  {
    slug: "vaaar-management",
    name: "Vaaar Management",
    tagline: "Trust operations dashboard",
    href: "https://vaaar-management.vercel.app/",
    githubUrl: "https://github.com/shubhammauryainfo/",
    date: "Nov 2024 – Dec 2024",
    category: "Client Work",
    badge: "50+ Members",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Vite", "Cloudinary"],
    description:
      "A MERN-based management dashboard built to streamline day-to-day operations for a 50+ member community trust.",
    highlights: [
      "Built for a 50+ member community organization.",
      "Centralized operations dashboard using React, Vite, Express, Node.js, and MongoDB.",
      "Media handling powered by Cloudinary."
    ],
    image: "/assets/images/projects/vaaarm.png",
    icon: "/assets/images/projects/vaaarm.png"
  },
  {
    slug: "vaaar-website",
    name: "Vaaar Trust Website",
    tagline: "Public community website",
    href: "https://vaaartrust.github.io/",
    date: "Nov 2024 – Dec 2024",
    category: "Client Work",
    stack: ["Laravel", "Jigsaw", "Tailwind CSS"],
    description:
      "A public-facing website for a 50+ member community organization highlighting initiatives, impact stories, and donor opportunities.",
    highlights: [
      "Static site built with Laravel Jigsaw and Tailwind CSS.",
      "Designed to clearly present initiatives, impact stories, and donor opportunities."
    ],
    image: "/assets/images/projects/vaaart.png",
    icon: "/assets/images/projects/vaaart.png"
  },
  {
    slug: "kamal-enterprises",
    name: "Kamal Enterprises",
    tagline: "Business client website",
    href: "https://kamalenterprises.ltd",
    category: "Client Work",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    description:
      "A business website built for a client with focused service presentation and a clean multi-section layout.",
    highlights: [
      "Responsive multi-section business site tailored to client service offerings."
    ],
    image: "/assets/images/projects/kamal-e.webp",
    icon: "/assets/images/projects/ke.png"
  },
  {
    slug: "resoo-build",
    name: "Resoo Build",
    tagline: "Resume builder web app",
    href: "https://resoo-build.vercel.app/",
    githubUrl: "https://github.com/shubhammauryainfo/",
    category: "Earlier Work",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Tailwind CSS"],
    description:
      "A resume builder created with React, Tailwind CSS, Node.js, and Express for fast resume generation.",
    highlights: [
      "Interactive React + Tailwind resume creation interface backed by Node.js and Express."
    ],
    image: "/assets/images/projects/resoo.png",
    icon: "/assets/images/projects/resoo.png"
  },
  {
    slug: "shree-academy",
    name: "Shree Academy",
    tagline: "Education platform & admin panel",
    href: "https://shreeacademy-project.free.nf/",
    category: "Earlier Work",
    stack: ["HTML", "CSS", "Bootstrap", "PHP", "SQL"],
    description:
      "An educational website template with an admin panel designed for content-heavy academic pages.",
    highlights: [
      "Structured multi-page layout paired with a PHP/SQL admin dashboard."
    ],
    image: "/assets/images/projects/shree.webp",
    icon: "/assets/images/projects/sa.png"
  },
  {
    slug: "educate-tutorials",
    name: "Educate Tutorials",
    tagline: "Tuition institute website",
    href: "https://et.fast-page.org/",
    category: "Earlier Work",
    stack: ["HTML", "CSS", "Bootstrap", "JavaScript", "PHP", "SQL"],
    description:
      "A client website with multiple sections and a flexible admin panel built for an education business.",
    highlights: [
      "Delivered for an education business with dynamic content management."
    ],
    image: "/assets/images/projects/educate.webp",
    icon: "/assets/images/projects/et.png"
  }
];

export const projectCategories: ProjectCategory[] = [
  "All",
  "Full-Stack",
  "Client Work",
  "Earlier Work"
];

export const experiences: ExperienceItem[] = [
  {
    kind: "Venture",
    role: "Co-Founder",
    organization: "Nexbytes Technologies",
    period: "Active",
    status: "Active",
    href: "https://nexbytes.in",
    summary:
      "Co-founding a digital venture focused on building modern web products, management platforms, and practical client solutions."
  },
  {
    kind: "Experience",
    role: "Web Developer Intern",
    organization: "Sai Ashirwad Informatia",
    location: "Mira Bhayandar",
    period: "Sep 2024 – Dec 2024",
    summary:
      "Client-facing internship building responsive websites and educational platforms.",
    highlights: [
      "Built dynamic client websites, including portfolio and educational platforms, using Laravel, Jigsaw, Tailwind CSS, and ReactJS.",
      "Delivered user-focused, responsive interfaces for real clients."
    ]
  }
];

export const education: EducationItem[] = [
  {
    degree: "M.Sc. Computer Science",
    institution: "University of Mumbai",
    period: "2026 – 2028",
    detail: "Pursuing"
  },
  {
    degree: "B.Sc. Computer Science",
    institution: "Abhinav College of Arts, Science and Commerce",
    period: "2023 – 2026",
    detail: "CGPA: 9.05 / 10"
  },
  {
    degree: "Senior Secondary (XII), Science",
    institution:
      "Kiran Patil Jr College, Nallasopara · Maharashtra State Board of Secondary and Higher Secondary Education",
    period: "2023",
    detail: "Percentage: 62.80%"
  }
];

export const certifications: CertificationItem[] = [
  {
    title: "Next.js with Tailwind CSS: build a frontend e-commerce project",
    issuer: "Udemy",
    date: "Dec 2024"
  },
  {
    title: "Unlock the power of PHP and MySQL",
    issuer: "Udemy",
    date: "Sep – Oct 2024"
  },
  {
    title: "C++ programming: beginners to advanced for developers",
    issuer: "Udemy",
    date: "Sep 2024"
  },
  {
    title: "Learn JavaScript for web development: foundation for React",
    issuer: "Udemy",
    date: "Aug – Sep 2024"
  }
];

export const leadership: LeadershipItem[] = [
  {
    organization: "NSS Volunteer",
    description: "Social service, community development, and awareness campaigns."
  },
  {
    organization: "ABVP",
    description: "Student activities, event management, and educational initiatives."
  }
];

export const testimonials: Testimonial[] = [
  {
    name: "Sonu Jha",
    role: "Founder of Educate Tutorials",
    quote:
      "Your brilliance is inspiring. You bring positivity and creativity wherever you go, and working with you is always a great experience.",
    image: "/assets/images/testimonials/sonujha.webp"
  },
  {
    name: "Rajat Vishwakarma",
    role: "UI/UX Designer",
    quote:
      "I admire your hard work and consistency. Your effort speaks for itself and your energy lifts the people around you.",
    image: "/assets/images/testimonials/rajat.webp"
  },
  {
    name: "Sunil Gupta",
    role: "Web Developer",
    quote:
      "Shubham's commitment and hard work shine through in everything he does.",
    image: "/assets/images/testimonials/sunil.webp"
  },
  {
    name: "Nilesh Shukla",
    role: "Software Developer",
    quote:
      "Working with Shubham has been an incredible experience. He turns ideas into reality and builds websites that exceed expectations.",
    image: "/assets/images/testimonials/Nilesh.webp"
  }
];

export const contactHighlights: ContactHighlight[] = [
  {
    title: "Full-Stack Web Apps",
    text: "Next.js, React, TypeScript, Node.js, MongoDB, PostgreSQL, Redis, and Laravel.",
    icon: FiCode
  },
  {
    title: "UI & Design-to-Code",
    text: "Bold, accessible, responsive interfaces crafted with clean engineering.",
    icon: FiArrowRight
  },
  {
    title: "Collaboration & Freelance",
    text: "Clear communication, practical execution, and steady iteration from idea to launch.",
    icon: FiCoffee
  }
];

export const footerText = "Built with Next.js, TypeScript & Tailwind CSS by Shubham Maurya.";

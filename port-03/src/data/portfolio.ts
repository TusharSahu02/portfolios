export type ProjectItem = {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  year: string;
  role: string;
  field: string;
  summary: string;
  metricLabel: string;
  metricValue: string;
  link: string;
  highlights: string[];
  stack: string[];
};

export const PROFILE = {
  name: "Tushar Sahu",
  monogram: "TS",
  handle: "@BuddyHidden",
  role: "AI Agent & Full-Stack Engineer",
  location: "Bengaluru, India",
  availability: "Open to builds",
  email: "tusharsahu.dev@gmail.com",
  website: "https://tusharsahu.in",
  socials: [
    { label: "GitHub", href: "https://github.com/TusharSahu02", tip: "GitHub", color: "#c6ff2e" },
    { label: "X", href: "https://x.com/BuddyHidden", tip: "X / Twitter", color: "#ffd84d" },
    { label: "LinkedIn", href: "https://linkedin.com/in/tusharsahu-rgh", tip: "LinkedIn", color: "#7be0ff" },
    { label: "Email", href: "mailto:tusharsahu.dev@gmail.com", tip: "Email", color: "#ff9ed2" },
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    slug: "mirabilia",
    index: "01",
    title: "Mirabilia",
    shortTitle: "Mirabilia",
    year: "2026",
    role: "Creator",
    field: "#c6ff2e",
    summary:
      "A browser-local suite of 553 developer and utility tools with zero backend, instant search, and consistent keyboard-friendly UI.",
    metricValue: "553",
    metricLabel: "local tools",
    link: "https://github.com/TusharSahu02/mirabilia",
    highlights: [
      "Zero-backend privacy-first architecture running completely in the browser.",
      "Categorized discovery and fast keyboard-driven tool switching.",
      "Deployed globally as a static Vite + React bundle on Cloudflare Pages.",
    ],
    stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Cloudflare Pages"],
  },
  {
    slug: "enterprise-si-agents",
    index: "02",
    title: "Enterprise SI AI Agents",
    shortTitle: "AI Agents",
    year: "2025–2026",
    role: "SDE",
    field: "#ffd84d",
    summary:
      "Production AI agents including an AI Interviewer integrating Langflow, n8n, and Jupyter across multi-cloud AWS and Azure trainer infra.",
    metricValue: "7",
    metricLabel: "prod agents",
    link: "https://tusharsahu.in",
    highlights: [
      "Integrated TOTP-based MFA/2FA and full observability with Prometheus, Grafana, Sanity, and PostHog.",
      "Architected multi-cloud trainer infrastructure spanning AWS and Azure.",
      "Engineered Core Web Vitals optimizations across customer-facing dashboards.",
    ],
    stack: ["Langflow", "n8n", "Jupyter", "AWS", "Azure", "Prometheus", "Grafana"],
  },
  {
    slug: "kloudstac-lms-mcp",
    index: "03",
    title: "B2B LMS & MCP Platform",
    shortTitle: "MCP + LMS",
    year: "2025",
    role: "SDE",
    field: "#7be0ff",
    summary:
      "End-to-end B2B LMS and production Model Context Protocol (MCP) agent system automating 50+ internal engineering workflows.",
    metricValue: "-84%",
    metricLabel: "API load",
    link: "https://tusharsahu.in",
    highlights: [
      "Reduced projected API load by 84% via caching, code splitting, and lazy loading.",
      "Built schema-validated MCP tool execution across 50+ internal workflows.",
      "Mentored 6 engineering interns across React, TypeScript, and Node.js.",
    ],
    stack: ["React", "TypeScript", "Zustand", "TanStack Query", "Node.js", "AWS", "MCP"],
  },
  {
    slug: "gitalok",
    index: "04",
    title: "GitaLok",
    shortTitle: "GitaLok",
    year: "2026",
    role: "Creator",
    field: "#ff9ed2",
    summary:
      "A calm Next.js web and mobile reading companion with a warm parchment palette, shimmer skeletons, and GitHub-hosted audio streaming.",
    metricValue: "Audio",
    metricLabel: "streaming",
    link: "https://github.com/TusharSahu02",
    highlights: [
      "Warm parchment aesthetic crafted for distraction-free reading sessions.",
      "Shimmer loading skeletons for smooth chapter and verse transitions.",
      "Direct GitHub-hosted audio streaming wired into the reading flow.",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Audio Streaming"],
  },
  {
    slug: "royal-bank-pacific",
    index: "05",
    title: "Royal Bank Pacific",
    shortTitle: "RBP",
    year: "2025",
    role: "Freelance",
    field: "#e9e7df",
    summary:
      "Multi-currency IBAN, treasury, and global payment operations platform structured for institutional clarity on desktop and mobile.",
    metricValue: "10+",
    metricLabel: "clients shipped",
    link: "https://www.royalbankpacific.com",
    highlights: [
      "Structured product architecture across IBAN infrastructure and merchant portals.",
      "Interactive modules covering treasury, settlements, and compliance screening.",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
];

export const EXPERIENCES = [
  {
    date: "2026 — Present",
    company: "Shiksha",
    role: "Software Engineer",
    summary:
      "Building full-stack web experiences, performance optimizations, and scalable product infrastructure.",
  },
  {
    date: "Nov 2025 — Jul 2026",
    company: "Enterprise SI",
    role: "Software Development Engineer",
    summary:
      "Built production AI agents (Langflow, n8n, Jupyter), multi-cloud AWS/Azure infra, TOTP MFA/2FA, and Prometheus/Grafana observability.",
  },
  {
    date: "Feb 2025 — Oct 2025",
    company: "Kloudstac",
    role: "Software Development Engineer",
    summary:
      "Architected an end-to-end B2B LMS cutting projected API load by 84%, shipped MCP agents across 50+ workflows, and mentored 6 interns.",
  },
];

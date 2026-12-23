export const PROFILE = {
  initials: "Ts",
  name: "Tushar Sahu",
  role: "AI & Full-Stack Software Engineer",
  location: "Bengaluru, India",
  tagline: "Production AI & cloud systems.",
  bio: "AI Agent and Full-Stack Software Engineer with 2.5 YOE building multi-agent orchestration, Model Context Protocol (MCP) tool servers, and multi-tenant backends across AWS and Azure—cutting projected API load by 84% and shipping across 10+ freelance clients.",
  email: "tusharsahu.dev@gmail.com",
  github: "https://github.com/TusharSahu02",
  linkedin: "https://www.linkedin.com/in/tusharsahu-rgh",
  x: "https://x.com/BuddyHidden",
  website: "https://www.tusharsahu.in",
  status: "Open to AI & full-stack roles",
};

export const METRICS = [
  {
    value: "-84%",
    label: "API load reduction",
    detail: "System-wide caching & bundle split",
  },
  {
    value: "50+",
    label: "MCP workflows",
    detail: "Schema-validated tool execution",
  },
  {
    value: "7",
    label: "Multi-agent systems",
    detail: "LangGraph, Langflow & n8n in prod",
  },
  {
    value: "10+",
    label: "Freelance clients",
    detail: "End-to-end delivery & 6 mentored",
  },
];

export interface ExperienceItem {
  id: string;
  company: string;
  type: string;
  role: string;
  period: string;
  location: string;
  highlights: string[];
  tags: string[];
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "shiksha",
    company: "Shiksha",
    type: "Full Time",
    role: "Software Engineer",
    period: "Aug 2026 — Present",
    location: "Bengaluru, India",
    highlights: [
      "Built and shipped full-stack web and mobile features across frontend and backend services, supporting admissions, learning flows, and production releases.",
      "Designed reliable API integrations, state management, and responsive interfaces focused on maintainability and smooth user journeys.",
    ],
    tags: ["Next.js", "TypeScript", "NestJS", "PostgreSQL"],
  },
  {
    id: "enterprise-si",
    company: "Enterprise SI (formerly Kloudstac)",
    type: "Full Time",
    role: "Software Development Engineer",
    period: "Feb 2025 — Jul 2026",
    location: "Bengaluru, India",
    highlights: [
      "Built and shipped production AI agents including an AI Interviewer agent, integrating Langflow, n8n, and Jupyter into agent workflows with admin analytics dashboards.",
      "Built a production AI agent system on Model Context Protocol (MCP) with schema-validated outputs used across 50+ internal workflows.",
      "Architected LMS-style trainer infrastructure and a production B2B LMS end-to-end—React/TypeScript/Zustand/TanStack Query, Node.js, interactive whiteboards, and a scoped API-key proxy across AWS and Azure.",
      "Cut projected API load by 84% through a system-wide performance audit, caching, code splitting, and lazy loading while optimizing Core Web Vitals.",
      "Designed multi-tenant auth with TOTP-based MFA/2FA, queued token-refresh, RBAC, and tenant isolation; set up Prometheus, Grafana, Sanity, and PostHog observability while mentoring 6 interns.",
    ],
    tags: ["MCP", "LangGraph", "AWS", "Azure", "React", "Node.js"],
  },
  {
    id: "jivandeep",
    company: "Jivandeep",
    type: "Full Time",
    role: "Software Development Engineer",
    period: "Jun 2024 — Jan 2025",
    location: "Raipur, India",
    highlights: [
      "Built real-time WebSocket messaging for doctor-patient interactions and appointment workflows supporting concurrent sessions.",
      "Shipped web and mobile features end-to-end across React/Next.js and FastAPI/Node.js microservices on AWS.",
      "Integrated video conferencing, messaging, and AI chatbot services into production backends, reducing manual escalation by ~45%.",
      "Implemented OTP-based auth and security hardening (rate limiting, CORS, CSRF, HSTS, CSP) across public endpoints.",
    ],
    tags: ["FastAPI", "WebSockets", "Next.js", "AWS"],
  },
  {
    id: "netzoptimse",
    company: "Netzoptimse",
    type: "Internship",
    role: "Frontend Developer",
    period: "Oct 2023 — Dec 2023",
    location: "Mohali, India",
    highlights: [
      "Developed responsive frontend features with React, delivering reusable components across multiple client projects.",
      "Translated Figma wireframes and prototypes into pixel-perfect, mobile-first production interfaces.",
    ],
    tags: ["React", "Figma", "CSS"],
  },
  {
    id: "penthara",
    company: "Penthara",
    type: "Internship",
    role: "React Developer",
    period: "Jul 2023 — Sep 2023",
    location: "Mohali, India",
    highlights: [
      "Built customizable SharePoint Framework (SPFx) web parts and extensions.",
      "Leveraged Power Platform (Power Apps, Power Automate, Power BI) to build interactive business reports and workflows.",
    ],
    tags: ["React", "SPFx", "Power BI"],
  },
];

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  location: string;
  domain: string;
  url: string;
  description: string;
  highlights: string[];
  stack: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "karrar",
    title: "Karrar Design",
    subtitle: "Luxury interior design web platform for a Dubai-based studio",
    category: "Client Build",
    location: "Dubai, UAE",
    domain: "karrardesign-projects.com",
    url: "https://karrardesign-projects.com",
    description:
      "Modern web platform engineered for Karrar Design—combining high-contrast editorial presentation, fluid motion transitions, and responsive cross-device layouts.",
    highlights: [
      "Luxury-focused UI architecture tailored for architectural and interior showcases",
      "Smooth page transitions and motion choreography powered by Framer Motion",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "Framer Motion", "Vercel"],
  },
  {
    id: "opjhrcrgh",
    title: "Fortis O.P. Jindal Hospital",
    subtitle:
      "Digital portal for a 100-bed tertiary care hospital & research center",
    category: "Healthcare Portal",
    location: "Raigarh, IN",
    domain: "www.opjhrcrgh.in",
    url: "https://www.opjhrcrgh.in",
    description:
      "Official web portal connecting patients with 24-hour emergency services, specialist directories, medical departments, and career listings.",
    highlights: [
      "Structured medical specialties, doctor directory, and 24/7 emergency access",
      "Fast, mobile-first information architecture for regional healthcare accessibility",
    ],
    stack: ["React", "Next.js", "Tailwind CSS", "Responsive UI"],
  },
  {
    id: "aurad",
    title: "auraD UI",
    subtitle:
      "Zero-dependency animated component library for React & React Native",
    category: "Open-Source UI",
    location: "Bengaluru, IN",
    domain: "aurad.tusharsahu.in",
    url: "https://aurad.tusharsahu.in",
    description:
      "Open-source collection of customizable, copy-paste UI components and motion primitives engineered for high Lighthouse performance and smooth choreography.",
    highlights: [
      "Copy-paste component architecture requiring zero external UI package lock-in",
      "Interactive component showcase with live playback controls and previews",
    ],
    stack: ["React", "Next.js", "TypeScript", "Framer Motion", "GSAP"],
  },
  {
    id: "shiksha-platform",
    title: "Shiksha",
    subtitle: "End-to-end MBBS abroad admissions & student management platform",
    category: "Full-Stack Platform",
    location: "Bengaluru, IN",
    domain: "www.shiksha.study",
    url: "https://www.shiksha.study",
    description:
      "Multi-role admissions platform guiding students across a 5-stage MBBS abroad pipeline—paired with an admin console for document verification and payments.",
    highlights: [
      "5-stage student admission tracker from application to visa workflows",
      "Multi-role RBAC across Super Admin, Admin, Student, and Parent portals",
    ],
    stack: [
      "Next.js 16",
      "NestJS 11",
      "TypeScript",
      "Prisma 7",
      "PostgreSQL",
      "Redis",
    ],
  },
  {
    id: "mascons",
    title: "Mascons",
    subtitle:
      "Enterprise fintech software & core banking infrastructure platform",
    category: "Enterprise Fintech",
    location: "India · Global",
    domain: "mascons.in",
    url: "https://mascons.in",
    description:
      "Corporate web platform powering digital wallets, neobanks, and cross-border payment rails across 12+ countries with interactive solution showcases.",
    highlights: [
      "Full-stack React + Express architecture with automated demo inquiry routing",
      "Accessible Radix UI primitives and command-driven navigation across 10 solutions",
    ],
    stack: ["React", "Vite", "Tailwind CSS", "Radix UI", "Node.js", "Express"],
  },
  {
    id: "royal-bank-pacific",
    title: "Royal Bank Pacific",
    subtitle:
      "Multi-currency IBAN, treasury & global payment operations infrastructure",
    category: "Fintech Platform",
    location: "Global",
    domain: "www.royalbankpacific.com",
    url: "https://www.royalbankpacific.com",
    description:
      "Enterprise financial operations web platform showcasing multi-currency IBAN issuance, real-time cross-border routing, treasury sweeps, and compliance workflows.",
    highlights: [
      "Structured product architecture across IBAN infrastructure and merchant portals",
      "High-contrast institutional design system across desktop and mobile",
    ],
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
];

export interface StackCategory {
  id: string;
  title: string;
  items: string[];
}

export const STACK_CATEGORIES: StackCategory[] = [
  {
    id: "ai",
    title: "AI & Agentic Tooling",
    items: [
      "Model Context Protocol (MCP)",
      "Claude Code",
      "RAG & Graph RAG",
      "Vector DBs (pgvector)",
      "LangChain",
      "LangGraph",
      "ADK",
      "AWS Bedrock",
      "LangSmith",
      "RAGAS",
      "Function Calling",
      "Prompt Engineering",
    ],
  },
  {
    id: "frontend",
    title: "Frontend Architecture",
    items: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "Redux",
      "TanStack Query",
      "Zustand",
      "Tailwind CSS",
      "Shadcn UI",
      "Framer Motion",
      "GSAP",
      "RSC & SSR",
    ],
  },
  {
    id: "backend",
    title: "Backend & Data Systems",
    items: [
      "Node.js",
      "Express.js",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "SSE",
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Auth & RBAC",
      "TOTP / MFA",
    ],
  },
  {
    id: "cloud",
    title: "Cloud, DevOps & Observability",
    items: [
      "AWS",
      "Azure",
      "Docker",
      "Kubernetes",
      "Terraform",
      "Git / GitHub",
      "CI/CD",
      "Prometheus",
      "Grafana",
    ],
  },
  {
    id: "perf",
    title: "Performance & Testing",
    items: [
      "Core Web Vitals",
      "Code Splitting",
      "Lazy Loading",
      "Caching",
      "Playwright",
      "Vitest",
      "Jest",
      "k6",
    ],
  },
  {
    id: "workflows",
    title: "Workflows & Analytics",
    items: ["n8n", "Langflow", "Sanity", "PostHog"],
  },
];

export const PIPELINE_STEPS = [
  {
    id: "01",
    label: "Client Surface",
    badge: "CWV Optimized",
    summary:
      "State-heavy React / Next.js interfaces with code splitting, optimistic mutations, and streaming SSE UI.",
    tech: "Next.js · React · TS",
  },
  {
    id: "02",
    label: "Scoped Proxy & Auth",
    badge: "-84% Load",
    summary:
      "Multi-tenant API gateway with TOTP/MFA, RBAC, queued token refresh, and edge caching.",
    tech: "FastAPI · Node · RBAC",
  },
  {
    id: "03",
    label: "Agent Orchestrator",
    badge: "50+ Flows",
    summary:
      "Stateful LangGraph agents and schema-validated MCP tool servers executing across internal workflows.",
    tech: "LangGraph · MCP",
  },
  {
    id: "04",
    label: "RAG, Data & Cloud",
    badge: "Telemetry",
    summary:
      "Hybrid pgvector retrieval, Prometheus/Grafana observability, and multi-cloud AWS/Azure runtimes.",
    tech: "pgvector · AWS · Azure",
  },
];

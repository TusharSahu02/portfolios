import {
  Briefcase08Icon,
  CodeXmlIcon,
  ComputerIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"

import type { Experience } from "@/features/portfolio/types/experiences"

export const EXPERIENCES: Experience[] = [
  {
    id: "shiksha",
    companyName: "Shiksha",
    companyIcon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
    companyWebsite: "https://www.shiksha.study",
    location: "Bengaluru, Karnataka, India",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Software Engineer",
        employmentPeriod: {
          start: "08.2026",
        },
        employmentType: "Full-time",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Built and shipped full-stack web and mobile features for Shiksha across frontend and backend services, supporting admissions, learning flows, and production releases.
- Designed reliable API integrations, state management, and responsive interfaces focused on maintainability and smooth user journeys.`,
        skills: [
          "Next.js",
          "React",
          "TypeScript",
          "Node.js",
          "PostgreSQL",
          "Redis",
        ],
        isExpanded: true,
      },
    ],
    isCurrentEmployer: true,
  },
  {
    id: "enterprise-si",
    companyName: "Enterprise SI (formerly Kloudstac)",
    companyIcon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
    location: "Bengaluru, Karnataka, India",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Software Development Engineer",
        employmentPeriod: {
          start: "02.2025",
          end: "07.2026",
        },
        employmentType: "Full-time",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Built and shipped production AI agents from client requirements, including an AI Interviewer agent, integrating Langflow, n8n, and Jupyter into agent workflows, with admin analytics dashboards for monitoring usage.
- Built a production AI agent system on Model Context Protocol (MCP), designing server integrations that give agents structured, real-time access to internal tools and data sources, enabling autonomous task execution with schema-validated outputs used across 50+ internal workflows.
- Architected LMS-style trainer infrastructure and a production B2B LMS end-to-end—spanning React/TypeScript/Zustand/TanStack Query frontends, Node.js services, interactive whiteboards, timer-based lab tracking, and a credit system provisioning scoped API keys and base URLs via a proxy layer across AWS and Azure.
- Cut projected API load by 84% through a system-wide performance audit, caching, code splitting, and lazy loading, while optimizing Core Web Vitals (LCP/CLS/INP) across state-heavy product surfaces.
- Designed multi-tenant authentication and security architecture, including TOTP-based MFA/2FA, queued token-refresh handling, role-based access control, and tenant isolation.
- Set up observability across the stack with Prometheus and Grafana for backend metrics and Sanity and PostHog for content and product analytics, while mentoring 6 interns across frontend, backend, UI/UX, and AI engineering.`,
        skills: [
          "TypeScript",
          "React",
          "Zustand",
          "TanStack Query",
          "Node.js",
          "MCP",
          "Langflow",
          "n8n",
          "AWS",
          "Azure",
          "Prometheus",
          "Grafana",
          "PostHog",
          "Sanity",
        ],
      },
    ],
  },
  {
    id: "jivandeep",
    companyName: "Jivandeep",
    companyIcon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
    location: "Raipur, Chhattisgarh, India",
    locationType: "On-site",
    positions: [
      {
        id: "1",
        title: "Software Development Engineer",
        employmentPeriod: {
          start: "06.2024",
          end: "01.2025",
        },
        employmentType: "Full-time",
        icon: <HugeiconsIcon icon={CodeXmlIcon} strokeWidth={1.75} />,
        description: `- Built real-time WebSocket messaging for doctor and patient interactions and appointment workflows, supporting concurrent sessions with a focus on reliability and high availability.
- Shipped web and mobile features end-to-end across a React/Next.js frontend and FastAPI/Node.js microservices backend on AWS.
- Integrated third-party video conferencing, messaging, and AI chatbot services into production backend services, reducing manual escalation by ~45% for routine patient queries.
- Implemented OTP-based authentication and a security hardening pass, including rate limiting, CORS, CSRF protection, HSTS, and CSP, across all public-facing endpoints.`,
        skills: [
          "React",
          "Next.js",
          "FastAPI",
          "Node.js",
          "WebSockets",
          "AWS",
          "Security",
        ],
      },
    ],
  },
  {
    id: "netzoptimse",
    companyName: "Netzoptimse",
    companyIcon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
    location: "Mohali, Punjab, India",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "Frontend Developer",
        employmentPeriod: {
          start: "10.2023",
          end: "12.2023",
        },
        employmentType: "Internship",
        icon: <HugeiconsIcon icon={ComputerIcon} strokeWidth={1.75} />,
        description: `- Developed responsive frontend features with React, delivering clean, reusable components across multiple client projects.
- Collaborated on UI/UX design using Figma, translating wireframes and prototypes into pixel-perfect, production-ready interfaces.
- Ensured cross-device consistency through responsive and mobile-first design patterns.`,
        skills: ["React", "JavaScript", "Figma", "Responsive UI"],
      },
    ],
  },
  {
    id: "penthara",
    companyName: "Penthara",
    companyIcon: <HugeiconsIcon icon={Briefcase08Icon} strokeWidth={1.75} />,
    location: "Mohali, Punjab, India",
    locationType: "Remote",
    positions: [
      {
        id: "1",
        title: "React Developer",
        employmentPeriod: {
          start: "07.2023",
          end: "09.2023",
        },
        employmentType: "Internship",
        icon: <HugeiconsIcon icon={ComputerIcon} strokeWidth={1.75} />,
        description: `- Built solutions utilizing SharePoint Framework (SPFx), creating customizable web parts and extensions.
- Leveraged the Power Platform—including Power Apps, Power Automate, and Power BI—to design and implement business processes and data visualizations.
- Created interactive reports using Power BI to support data-driven decision-making.`,
        skills: ["React", "SPFx", "Power Apps", "Power Automate", "Power BI"],
      },
    ],
  },
]

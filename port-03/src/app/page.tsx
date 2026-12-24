import type { CSSProperties, ReactNode } from "react"
import { HeroScrollTransition } from "@/components/hero-scroll-transition"
import { WorkScrollHorizontal } from "@/components/work-scroll-horizontal"

const EMAIL = "tusharsahu.dev@gmail.com"
const GITHUB = "https://github.com/TusharSahu02"
const LINKEDIN = "https://linkedin.com/in/tusharsahu-rgh"
const X = "https://x.com/BuddyHidden"

const COLORS = ["#ff5a1f", "#c6ff2e", "#2bb8ff", "#7c5cff", "#ffc400"]

const cssVars = (vars: Record<string, string | number>) =>
  vars as CSSProperties

function MailIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Zm18 3-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
    </svg>
  )
}

function GithubIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="16"
      height="16"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6ZM2 9h4v12H2zM4 2a2 2 0 1 1 0 4 2 2 0 0 1 0-4" />
    </svg>
  )
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
      <path
        d="M18.9 2H22l-6.8 7.8L23 22h-6.3l-4.9-7.4L5.3 22H2.1l8.2-9.4L1 2h6.5l4.5 6.8L18.9 2Zm-1.1 18h1.7L6.5 4H4.7L17.8 20Z"
        fill="currentColor"
      />
    </svg>
  )
}

function ContactLink({
  href,
  label,
  color,
  icon,
  children,
  tip,
}: {
  href: string
  label: string
  color: string
  icon?: ReactNode
  children: ReactNode
  tip?: string
}) {
  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noreferrer" : undefined}
      aria-label={label}
      data-tip={tip}
      style={cssVars({ "--c": color })}
    >
      <i>{icon}</i>
      {children}
    </a>
  )
}

function Nav() {
  return (
    <header className="nav">
      <a className="nav-mark" aria-label="Tushar Sahu, home" href="#top">
        <img alt="" width="28" height="28" src="/avatar.png" />
        <span className="nav-name">Tushar-Devs</span>
      </a>
      <nav aria-label="Pages">
        <a href="#work">Projects</a>
        <a href="/about">About</a>
        <a href="#contact">Contact</a>
      </nav>
      <a className="nav-cta" href={`mailto:${EMAIL}`}>
        Get in touch
      </a>
      <button type="button" className="nav-cta nav-contact" popoverTarget="reach">
        Contact
      </button>
      <div
        className="reach"
        id="reach"
        popover="auto"
        role="dialog"
        aria-label="Contact"
      >
        <button
          type="button"
          className="reach-out"
          popoverTarget="reach"
          popoverTargetAction="hide"
          tabIndex={-1}
          aria-hidden="true"
        />
        <strong>Let&apos;s talk</strong>
        <p>I&apos;m open to freelance projects and AI engineering roles.</p>
        <a href={`mailto:${EMAIL}`}>
          <b>Email</b>
          {EMAIL}
        </a>
        <a href={GITHUB} target="_blank" rel="noreferrer">
          <b>GitHub</b>TusharSahu02
        </a>
        <a href={LINKEDIN} target="_blank" rel="noreferrer">
          <b>LinkedIn</b>tusharsahu-rgh
        </a>
        <a href={X} target="_blank" rel="noreferrer">
          <b>X</b>@BuddyHidden
        </a>
        <button type="button" popoverTarget="reach" popoverTargetAction="hide">
          Close
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section className="h-hero" id="top">
      <div className="mono h-meta">
        <img alt="" width="64" height="64" src="/avatar.png" />
        <h1 className="h-who">Tushar Sahu (Tushar) · Software Engineer</h1>
        <span className="h-status h-pop">
          <button type="button" className="h-pop-btn" aria-controls="h-contact">
            <i className="h-dot" />
            Open to work
          </button>
          <span
            className="h-card h-contact"
            id="h-contact"
            role="group"
            aria-label="Contact"
          >
            <b>Let&apos;s talk</b>
            <span className="h-contact-lead">
              Freelance builds and AI engineering roles.
            </span>
            <ContactLink
              href={`mailto:${EMAIL}`}
              label="Email"
              color="#ff5a1f"
              icon={<MailIcon />}
            >
              <span>Email</span>
              <em>{EMAIL}</em>
            </ContactLink>
            <ContactLink
              href={GITHUB}
              label="GitHub"
              color="#2bb8ff"
              icon={<GithubIcon />}
            >
              <span>GitHub</span>
              <em>TusharSahu02</em>
            </ContactLink>
            <ContactLink
              href={LINKEDIN}
              label="LinkedIn"
              color="#ffc400"
              icon={<LinkedinIcon />}
            >
              <span>LinkedIn</span>
              <em>tusharsahu-rgh</em>
            </ContactLink>
          </span>
        </span>
      </div>

      <div className="h-stack" role="img" aria-label="TUSHAR SAHU">
        {["TUSHAR", "SAHU"].map((word) => (
          <span className="h-line" key={word}>
            {word.split("").map((letter, i) => (
              <span key={`${letter}-${i}`}>{letter}</span>
            ))}
          </span>
        ))}
      </div>

      <dl className="h-facts">
        <div>
          <dt className="mono">Now</dt>
          <dd>Software Engineer at Shiksha</dd>
        </div>
        <div>
          <dt className="mono">Contact</dt>
          <dd className="h-icons">
            <a
              aria-label="Email"
              data-tip="Email"
              href={`mailto:${EMAIL}`}
              style={cssVars({ "--c": "#ff5a1f" })}
            >
              <MailIcon />
            </a>
            <a
              aria-label="GitHub"
              data-tip="GitHub"
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
              style={cssVars({ "--c": "#2bb8ff" })}
            >
              <GithubIcon />
            </a>
            <a
              aria-label="LinkedIn"
              data-tip="LinkedIn"
              href={LINKEDIN}
              target="_blank"
              rel="noreferrer"
              style={cssVars({ "--c": "#ffc400" })}
            >
              <LinkedinIcon />
            </a>
            <a
              aria-label="X"
              data-tip="X"
              href={X}
              target="_blank"
              rel="noreferrer"
              style={cssVars({ "--c": "#7c5cff" })}
            >
              <XIcon />
            </a>
          </dd>
        </div>
        <div>
          <dt className="mono">Based in</dt>
          <dd>Bengaluru, India · works your hours</dd>
        </div>
      </dl>

      <div className="h-side">
        <p className="h-line-copy">
          I build multi-agent systems, MCP tool servers and{" "}
          <em>multi-tenant cloud backends.</em>
        </p>
        <div className="h-cta">
          <a className="btn btn--solid" href={`mailto:${EMAIL}`}>
            Email me
          </a>
          <a className="btn" href="#work">
            See the work
          </a>
        </div>
      </div>
    </section>
  )
}

const EXPERIENCE = [
  {
    date: "Aug 2026 – Present",
    company: "Shiksha",
    role: "Software Engineer",
    summary:
      "Building admissions and learning products across web and mobile with Next.js, Node.js, PostgreSQL and Redis.",
  },
  {
    date: "Feb 2025 – Jul 2026",
    company: "Enterprise SI (formerly Kloudstac)",
    role: "Software Development Engineer",
    summary:
      "Shipped production AI agents and MCP tool servers, multi-tenant LMS infrastructure across AWS and Azure, and cut projected API load by 84%.",
  },
  {
    date: "Jun 2024 – Jan 2025",
    company: "Jivandeep",
    role: "Software Development Engineer",
    summary:
      "Real-time WebSocket messaging, appointment workflows and FastAPI/Node services on AWS for a healthcare platform.",
  },
  {
    date: "Oct 2023 – Dec 2023",
    company: "Netzoptimse",
    role: "Frontend Developer (Intern)",
    summary:
      "Responsive React interfaces for client projects, from Figma wireframes to production-ready components.",
  },
]

function Experience() {
  return (
    <section className="h-exp" id="experience">
      <header className="sec-head">
        <h2>Experience</h2>
        <a className="link" href="/about">
          About
        </a>
      </header>
      <ol className="exp-list">
        {EXPERIENCE.map((job) => (
          <li key={`${job.company}-${job.date}`}>
            <a className="exp-row" href="#work">
              <span className="mono exp-date">{job.date}</span>
              <div>
                <h3>{job.company}</h3>
                <p className="exp-role">{job.role}</p>
              </div>
              <p className="exp-sum">{job.summary}</p>
              <span className="exp-open">Work</span>
            </a>
          </li>
        ))}
      </ol>
    </section>
  )
}

type PipeNode = { label: string; sub: string; kind?: string }

function PipeDiagram({
  id,
  label,
  nodes,
}: {
  id: string
  label: string
  nodes: PipeNode[]
}) {
  const xs = nodes.map((_, i) => 20 + i * 250)
  const cy = 78

  return (
    <figure className="pipe">
      <svg viewBox="0 0 1000 156" role="img" aria-label={label}>
        {xs.slice(0, -1).map((x, i) => (
          <path
            key={`${id}-e${i}`}
            id={`${id}-e${i}`}
            className="pipe-wire"
            d={`M${x + 210},${cy} C${x + 230},${cy} ${x + 230},${cy} ${x + 250},${cy}`}
          />
        ))}
        {nodes.map((node, i) => (
          <g
            key={`${id}-n${i}`}
            className={`pipe-node pipe-node--${node.kind ?? "step"}`}
            transform={`translate(${xs[i]},40)`}
          >
            <rect
              width="210"
              height="76"
              rx={node.kind === "store" ? 38 : 12}
            />
            <text x="18" y="32" className="pipe-label">
              {node.label}
            </text>
            <text x="18" y="56" className="pipe-sub">
              {node.sub}
            </text>
          </g>
        ))}
      </svg>
    </figure>
  )
}

const WORK = [
  {
    title: "Shiksha",
    meta: "01 / Software Engineer",
    field: "#c6ff2e",
    description:
      "End-to-end MBBS abroad admissions platform with a five-stage student tracker, multi-role portals and AI-assisted document verification.",
    stats: [
      ["5-stage", "admission tracker"],
      ["4", "role portals"],
    ],
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1000&q=80",
    nodes: [
      { label: "Applicant", sub: "web + mobile", kind: "io" },
      { label: "Admissions API", sub: "NestJS · Prisma" },
      { label: "Verification", sub: "AI-assisted", kind: "gate" },
      { label: "Student CRM", sub: "PostgreSQL + R2", kind: "store" },
    ],
  },
  {
    title: "Enterprise AI agents",
    meta: "02 / AI Engineer",
    field: "#ff5a1f",
    description:
      "Production agent system on Model Context Protocol: schema-validated tool servers, multi-tenant auth and observability across AWS and Azure.",
    stats: [
      ["50+", "MCP workflows"],
      ["84%", "API load cut"],
    ],
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1000&q=80",
    nodes: [
      { label: "Agent", sub: "orchestration", kind: "model" },
      { label: "MCP servers", sub: "50+ workflows" },
      { label: "Policy gate", sub: "RBAC · 2FA", kind: "gate" },
      { label: "Data & tools", sub: "multi-tenant", kind: "store" },
    ],
  },
  {
    title: "auraD UI",
    meta: "03 / Open source",
    field: "#2bb8ff",
    description:
      "Zero-dependency animated component library for React and React Native, with copy-paste components and scroll choreography.",
    stats: [
      ["OSS", "React + RN"],
      ["0", "runtime deps"],
    ],
    image:
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1000&q=80",
    nodes: [
      { label: "Source", sub: "copy-paste", kind: "io" },
      { label: "Motion layer", sub: "Framer · GSAP" },
      { label: "Showcase", sub: "live previews", kind: "gate" },
      { label: "Your app", sub: "no lock-in", kind: "store" },
    ],
  },
  {
    title: "Karrar Design",
    meta: "04 / Full-stack",
    field: "#7c5cff",
    description:
      "Luxury interior design platform for a Dubai studio: motion-led showcases, smooth page transitions and a fully responsive layout.",
    stats: [
      ["Next.js", "React + Motion"],
      ["Dubai", "client"],
    ],
    image:
      "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1000&q=80",
    nodes: [
      { label: "Visitor", sub: "web", kind: "io" },
      { label: "Showcase", sub: "projects · spaces" },
      { label: "Motion", sub: "page transitions", kind: "gate" },
      { label: "CMS", sub: "content", kind: "store" },
    ],
  },
  {
    title: "Mirabilia",
    meta: "05 / Creator",
    field: "#ffc400",
    description:
      "Browser-local suite of 553 developer utilities with no backend: fast search, categories and a keyboard-friendly interface.",
    stats: [
      ["553", "tools"],
      ["0", "backend"],
    ],
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=1000&q=80",
    nodes: [
      { label: "You", sub: "browser", kind: "io" },
      { label: "Search", sub: "instant" },
      { label: "Tool runner", sub: "local only", kind: "gate" },
      { label: "Output", sub: "never uploaded", kind: "store" },
    ],
  },
]

function Work() {
  return (
    <section id="work">
      <WorkScrollHorizontal
        header={
          <header className="sec-head">
            <h2>Selected work</h2>
            <a className="link" href={GITHUB} target="_blank" rel="noreferrer">
              All projects
            </a>
          </header>
        }
      >
        {WORK.map((project, i) => (
          <a
            className="rail-card"
            href="#contact"
            key={project.title}
            style={cssVars({ "--field": project.field })}
          >
            <div className="rail-top">
              <span className="mono">{project.meta}</span>
            </div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="rail-diagram">
              <img
                src={project.image}
                alt={project.title}
                loading="lazy"
                style={{
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                  borderRadius: "12px",
                  display: "block",
                }}
              />
            </div>
            <dl>
              {project.stats.map(([value, label]) => (
                <div key={label}>
                  <dd>{value}</dd>
                  <dt>{label}</dt>
                </div>
              ))}
            </dl>
          </a>
        ))}
      </WorkScrollHorizontal>
    </section>
  )
}

function Heatmap() {
  const cells = Array.from({ length: 364 }, (_, i) => {
    const week = Math.floor(i / 7)
    const seed = (i * 2654435761) % 4294967296
    const value = seed % 100
    const level =
      value > 88 ? 4 : value > 70 ? 3 : value > 45 ? 2 : value > 22 ? 1 : 0
    return { week, level }
  })
  const total = cells.reduce((sum, cell) => sum + cell.level * 3, 0)

  return (
    <figure
      className="heat"
      aria-label={`${total} contributions in the last year`}
    >
      <div className="heat-grid" style={cssVars({ "--offset": 4 })}>
        {cells.map((cell, i) => (
          <i
            key={i}
            className={`l${cell.level}`}
            title={`week ${cell.week + 1}`}
            style={cssVars({ "--c": cell.week })}
          />
        ))}
      </div>
      <figcaption>
        <b>{total.toLocaleString("en-IN")}</b> contributions in the last year.
      </figcaption>
    </figure>
  )
}

function About() {
  return (
    <section className="h-about" id="about">
      <div>
        <h2>Shipping, every day.</h2>
        <a className="link" href={GITHUB} target="_blank" rel="noreferrer">
          GitHub
        </a>
      </div>
      <Heatmap />
    </section>
  )
}

function Footer() {
  return (
    <footer className="foot" id="contact">
      <div className="foot-top">
        <div>
          <h2>Have something to build?</h2>
          <div className="foot-actions">
            <a className="btn btn--solid" href={`mailto:${EMAIL}`}>
              Email me
            </a>
            <a
              className="btn"
              href={GITHUB}
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
        <dl className="foot-sheet">
          <div>
            <dt className="mono">Status</dt>
            <dd>
              <i className="h-dot" />
              Open to work: freelance builds and AI engineering roles
            </dd>
          </div>
          <div>
            <dt className="mono">Based in</dt>
            <dd>Bengaluru, India · IST, works your hours</dd>
          </div>
          <div>
            <dt className="mono">Expertise</dt>
            <dd className="foot-links">
              <a href="#work">AI agents</a>
              <a href="#work">MCP systems</a>
              <a href="#work">Cloud infra</a>
            </dd>
          </div>
          <div>
            <dt className="mono">Email</dt>
            <dd>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
            </dd>
          </div>
          <div>
            <dt className="mono">Elsewhere</dt>
            <dd className="foot-links">
              <a href={GITHUB} target="_blank" rel="noreferrer">
                <GithubIcon />
                GitHub
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                <LinkedinIcon />
                LinkedIn
              </a>
              <a href={X} target="_blank" rel="noreferrer">
                <XIcon />
                X
              </a>
            </dd>
          </div>
        </dl>
      </div>
      <p className="foot-copy mono">© 2026 Tushar Sahu</p>
      <p className="foot-mark" aria-hidden="true">
        {"TUSHAR".split("").map((letter, i) => (
          <span key={`${letter}-${i}`} style={cssVars({ "--c": COLORS[i % COLORS.length] })}>
            {letter}
          </span>
        ))}
      </p>
    </footer>
  )
}

export default function Home() {
  return (
    <>
      <main>
        <div className="home">
          <HeroScrollTransition hero={<Hero />} next={<Experience />} />
          <Work />
          <About />
        </div>
      </main>
      <div className="scroll-dot" aria-hidden="true">
        <i />
      </div>
    </>
  )
}

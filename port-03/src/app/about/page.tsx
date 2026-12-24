import type { Metadata } from "next"
import { EXPERIENCES, PROFILE } from "@/data/portfolio"

export const metadata: Metadata = {
  title: `About — ${PROFILE.name}`,
  description: `About ${PROFILE.name}, ${PROFILE.role} based in ${PROFILE.location}.`,
}

const PRINCIPLES = [
  {
    title: "Ship what works",
    body: "Prefer small, observable systems in production over theoretical complexity.",
  },
  {
    title: "Schema-first agents",
    body: "Every MCP tool and LLM workflow gets typed inputs, explicit validation, and clear failure paths.",
  },
  {
    title: "Fast interfaces",
    body: "Static-first builds, minimal JavaScript, and crisp typography that respects the user's screen.",
  },
]

const OPEN_SOURCE = [
  {
    name: "Mirabilia",
    desc: "Browser-local suite of 553 developer and utility tools with zero backend.",
    meta: "React · TS",
  },
  {
    name: "GitaLok",
    desc: "Calm Next.js reading companion with warm parchment palette and audio streaming.",
    meta: "Next.js",
  },
  {
    name: "MCP Tooling",
    desc: "Production Model Context Protocol servers and automation workflows in Python and Node.js.",
    meta: "FastMCP · TS",
  },
]

export default function AboutPage() {
  return (
    <main>
      <section className="ab-hero">
        <div>
          <h1>About</h1>
          <p className="ab-lede">
            I&apos;m {PROFILE.name}, an {PROFILE.role} based in{" "}
            {PROFILE.location}.
          </p>
          <p>
            Over the last 2.5 years I&apos;ve built full-stack web applications,
            multi-cloud trainer infrastructure across AWS and Azure, and
            production AI agent systems—including MCP servers automating 50+
            internal engineering workflows and an AI Interviewer integrating
            Langflow, n8n, and Jupyter.
          </p>
        </div>

        <dl className="foot-sheet" style={{ color: "var(--ink)", borderColor: "var(--line)" }}>
          <div style={{ borderColor: "var(--line)" }}>
            <dt className="mono">ROLE</dt>
            <dd>{PROFILE.role}</dd>
          </div>
          <div style={{ borderColor: "var(--line)" }}>
            <dt className="mono">BASE</dt>
            <dd>{PROFILE.location}</dd>
          </div>
          <div style={{ borderColor: "var(--line)" }}>
            <dt className="mono">EMAIL</dt>
            <dd>
              <a href={`mailto:${PROFILE.email}`} style={{ color: "var(--blue)" }}>
                {PROFILE.email}
              </a>
            </dd>
          </div>
          <div style={{ borderColor: "var(--line)" }}>
            <dt className="mono">STATUS</dt>
            <dd>{PROFILE.availability}</dd>
          </div>
        </dl>
      </section>

      <section className="ab-sec">
        <h2>Principles</h2>
        <ul className="ab-principles">
          {PRINCIPLES.map((item) => (
            <li key={item.title}>
              <h3>{item.title}</h3>
              <p style={{ color: "rgba(255,255,255,0.85)" }}>{item.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="ab-sec">
        <h2>Experience</h2>
        <ul className="ab-roles">
          {EXPERIENCES.map((exp) => (
            <li key={exp.company}>
              <span className="mono" style={{ color: "var(--muted)" }}>
                {exp.date}
              </span>
              <h3>
                {exp.company}
                <span>{exp.role}</span>
              </h3>
              <p>{exp.summary}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="ab-sec">
        <h2>Open source &amp; builds</h2>
        <p className="ab-note">
          Selected personal projects and developer tooling.
        </p>
        <ul className="ab-oss">
          {OPEN_SOURCE.map((item) => (
            <li key={item.name}>
              <div
                style={{
                  borderBottom: "1px solid var(--line)",
                  gridTemplateColumns: "minmax(0,1fr) minmax(0,2fr) auto",
                  gap: "1.5rem",
                  padding: "1.1rem 0",
                  display: "grid",
                }}
              >
                <b>{item.name}</b>
                <span>{item.desc}</span>
                <em className="mono">{item.meta}</em>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

import type { CSSProperties } from "react"
import Link from "next/link"
import { PROFILE } from "@/data/portfolio"

const EMAIL = PROFILE.email
const GITHUB = "https://github.com/TusharSahu02"
const LINKEDIN = "https://linkedin.com/in/tusharsahu-rgh"
const X = "https://x.com/BuddyHidden"

const COLORS = ["#ff5a1f", "#c6ff2e", "#2bb8ff", "#7c5cff", "#ffc400"]

const cssVars = (vars: Record<string, string | number>) =>
  vars as CSSProperties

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

export function Footer() {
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
              <Link href="/#work">AI agents</Link>
              <Link href="/#work">MCP systems</Link>
              <Link href="/#work">Cloud infra</Link>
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

"use client"

import Link from "next/link"
import { useLenis } from "lenis/react"
import { PROFILE } from "@/data/portfolio"

const EMAIL = PROFILE.email
const GITHUB = "https://github.com/TusharSahu02"
const LINKEDIN = "https://linkedin.com/in/tusharsahu-rgh"
const X = "https://x.com/BuddyHidden"

export function Nav() {
  const lenis = useLenis()

  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const footer = document.getElementById("contact")
    if (footer) {
      e.preventDefault()
      if (lenis) {
        lenis.scrollTo(footer, { duration: 1.1 })
      } else {
        footer.scrollIntoView({ behavior: "smooth" })
      }
    }
  }

  return (
    <header className="nav">
      <Link className="nav-mark" aria-label="Tushar Sahu, home" href="/">
        <img alt="" width="28" height="28" src="/avatar.png" />
        <span className="nav-name">Tushar-Devs</span>
      </Link>
      <nav aria-label="Pages">
        <Link href="/#work">Projects</Link>
        <Link href="/about">About</Link>
        <Link href="/#contact" onClick={handleContactClick}>
          Contact
        </Link>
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

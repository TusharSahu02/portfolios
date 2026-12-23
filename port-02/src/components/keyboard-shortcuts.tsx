"use client"

import { useEffect, useState } from "react"
import { useTheme } from "next-themes"
import {
  CheckIcon,
  CopyIcon,
  ExternalLinkIcon,
  MoonIcon,
  SearchIcon,
  SunIcon,
} from "lucide-react"

import { SOCIAL } from "@/features/portfolio/data/social-links"

const SECTIONS = [
  { label: "Stack", href: "#stack" },
  { label: "Architecture", href: "#architecture" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
]

export function KeyboardShortcuts() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((prev) => !prev)
      } else if (e.key === "Escape") {
        setOpen(false)
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [])

  if (!open) return null

  const copyEmail = async () => {
    await navigator.clipboard.writeText("tusharsahu.dev@gmail.com")
    setCopied(true)
    setTimeout(() => {
      setCopied(false)
      setOpen(false)
    }, 800)
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 p-4 pt-[15vh] backdrop-blur-[2px]"
      onClick={() => setOpen(false)}
    >
      <div
        className="w-full max-w-md overflow-hidden border border-line bg-background shadow-2xl"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-label="Command palette"
      >
        <div className="flex items-center gap-2 border-b border-line px-3 py-2.5 text-sm text-muted-foreground">
          <SearchIcon className="size-4 shrink-0" />
          <span className="flex-1 font-mono text-xs">Quick actions</span>
          <kbd className="border border-line px-1.5 py-0.5 font-mono text-[0.625rem]">
            ESC
          </kbd>
        </div>

        <div className="grid gap-1 p-2">
          <div className="px-2 py-1 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
            Sections
          </div>
          {SECTIONS.map((s) => (
            <a
              key={s.href}
              href={s.href}
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-2 py-1.5 text-sm hover:bg-accent-muted"
            >
              <span>{s.label}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {s.href}
              </span>
            </a>
          ))}

          <div className="mt-1 border-t border-line px-2 pt-2 pb-1 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
            Actions
          </div>
          <button
            type="button"
            onClick={copyEmail}
            className="flex w-full items-center justify-between px-2 py-1.5 text-left text-sm hover:bg-accent-muted"
          >
            <span>Copy email</span>
            {copied ? (
              <CheckIcon className="size-3.5 text-emerald-500" />
            ) : (
              <CopyIcon className="size-3.5 text-muted-foreground" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              setTheme(resolvedTheme === "dark" ? "light" : "dark")
              setOpen(false)
            }}
            className="flex w-full items-center justify-between px-2 py-1.5 text-left text-sm hover:bg-accent-muted"
          >
            <span>Toggle theme</span>
            {resolvedTheme === "dark" ? (
              <SunIcon className="size-3.5 text-muted-foreground" />
            ) : (
              <MoonIcon className="size-3.5 text-muted-foreground" />
            )}
          </button>

          <div className="mt-1 border-t border-line px-2 pt-2 pb-1 font-mono text-[0.625rem] tracking-wider text-muted-foreground uppercase">
            Links
          </div>
          {Object.values(SOCIAL).map((profile) => (
            <a
              key={profile.href}
              href={profile.href}
              target="_blank"
              rel="noopener"
              onClick={() => setOpen(false)}
              className="flex items-center justify-between px-2 py-1.5 text-sm hover:bg-accent-muted"
            >
              <span>{profile.title}</span>
              <ExternalLinkIcon className="size-3.5 text-muted-foreground" />
            </a>
          ))}
        </div>
      </div>
    </div>
  )
}

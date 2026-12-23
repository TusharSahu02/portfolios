"use client";

import { PROFILE } from "@/lib/data";
import { useCallback, useEffect, useRef, useState } from "react";

interface CommandItem {
  group: string;
  label: string;
  href?: string;
  ext?: boolean;
  hint?: string;
  run?: () => void;
}

export function Navbar() {
  const [dark, setDark] = useState(true);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const [isMac, setIsMac] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  const toggleTheme = useCallback(() => {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {}
    setDark(next);
  }, []);

  const copyEmail = useCallback(() => {
    navigator.clipboard?.writeText(PROFILE.email).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }, []);

  const commands: CommandItem[] = [
    { group: "Go to", label: "About", href: "#top" },
    { group: "Go to", label: "Pipeline", href: "#pipeline" },
    { group: "Go to", label: "Experience", href: "#experience" },
    { group: "Go to", label: "Projects", href: "#projects" },
    { group: "Go to", label: "Stack", href: "#stack" },
    { group: "Go to", label: "Contact", href: "#contact" },
    { group: "Links", label: "GitHub", href: PROFILE.github, ext: true },
    { group: "Links", label: "LinkedIn", href: PROFILE.linkedin, ext: true },
    { group: "Links", label: "X / Twitter", href: PROFILE.x, ext: true },
    {
      group: "Actions",
      label: copied ? "Email copied!" : "Copy email address",
      run: copyEmail,
    },
    {
      group: "Actions",
      label: dark ? "Switch to light theme" : "Switch to dark theme",
      hint: "D",
      run: toggleTheme,
    },
  ].filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase())
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isInput = /INPUT|TEXTAREA|SELECT/.test(
        document.activeElement?.tagName || ""
      );
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setPaletteOpen(false);
        setMenuOpen(false);
        return;
      }
      if (
        !isInput &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        e.key.toLowerCase() === "d"
      ) {
        toggleTheme();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [toggleTheme]);

  useEffect(() => {
    if (paletteOpen) {
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [paletteOpen]);

  const execute = (item?: CommandItem) => {
    setPaletteOpen(false);
    if (!item) return;
    if (item.run) {
      item.run();
      return;
    }
    if (item.ext && item.href) {
      window.open(item.href, "_blank", "noopener,noreferrer");
      return;
    }
    if (item.href) {
      window.location.href = item.href;
    }
  };

  const navLinkClass =
    "flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-lg text-muted hover:text-fg transition-colors";
  const iconBtnClass =
    "grid place-items-center w-8 h-8 rounded-full border border-line text-muted hover:text-fg transition-colors";

  return (
    <>
      <header className="sticky top-0 z-50 bg-bg/85 backdrop-blur-xl">
        <nav className="relative mx-auto flex h-14 max-w-[46rem] items-center justify-between gap-2 px-4 text-[14px]">
          <a
            href="#top"
            aria-label={`${PROFILE.name}, home`}
            className="sign text-[20px] leading-none text-fg transition-colors hover:text-accent"
          >
            {PROFILE.initials}
          </a>

          {/* Center floating pill matching adityawagh.online */}
          <div className="absolute left-1/2 top-0 hidden h-full -translate-x-1/2 items-center rounded-b-2xl border-x border-b border-line bg-surface px-2 sm:flex sm:px-3">
            <a href="#top" className={`${navLinkClass} text-fg`}>
              Home
            </a>
            <a href="#projects" className={navLinkClass}>
              Projects
            </a>
            <a href="#experience" className={navLinkClass}>
              Experience
            </a>
            <a href="#contact" className={navLinkClass}>
              Contact
            </a>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              title={`Search (${isMac ? "⌘" : "Ctrl"} K)`}
              aria-label="Open quick menu"
              className={iconBtnClass}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              title="Switch theme (D)"
              aria-label={
                dark ? "Switch to light theme" : "Switch to dark theme"
              }
              className={iconBtnClass}
            >
              {dark ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="h-4 w-4"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="h-4 w-4"
                >
                  <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
                </svg>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              className={`${iconBtnClass} sm:hidden`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                className="h-4 w-4"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </nav>

        {menuOpen && (
          <>
            <button
              type="button"
              className="fixed inset-0 top-14 z-40 cursor-default bg-transparent sm:hidden"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
            />
            <div className="menu-drop absolute right-4 top-[3.6rem] z-50 w-56 rounded-2xl border border-line bg-surface p-1.5 shadow-[0_20px_50px_-15px_rgb(0_0_0/0.5)] sm:hidden">
              {[
                ["Home", "#top"],
                ["Pipeline", "#pipeline"],
                ["Experience", "#experience"],
                ["Projects", "#projects"],
                ["Stack", "#stack"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <a
                  key={label}
                  href={href}
                  onClick={() => setMenuOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[15px] text-fg/90 hover:bg-raised"
                >
                  {label}
                  <span className="text-muted">→</span>
                </a>
              ))}
            </div>
          </>
        )}
      </header>

      {/* Command Palette */}
      {paletteOpen && (
        <div
          className="fixed inset-0 z-[60] bg-black/40 px-4 pt-[14vh] backdrop-blur-[2px]"
          onMouseDown={() => setPaletteOpen(false)}
        >
          <dialog
            open
            aria-label="Quick menu"
            className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-line bg-surface p-0 text-fg shadow-[0_30px_80px_-20px_rgb(0_0_0/0.5)]"
            onMouseDown={(e) => e.stopPropagation()}
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setActiveIndex(0);
              }}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") {
                  e.preventDefault();
                  setActiveIndex((i) => Math.min(i + 1, commands.length - 1));
                } else if (e.key === "ArrowUp") {
                  e.preventDefault();
                  setActiveIndex((i) => Math.max(i - 1, 0));
                } else if (e.key === "Enter") {
                  e.preventDefault();
                  execute(commands[activeIndex]);
                }
              }}
              placeholder="Type a command or search..."
              className="w-full border-b border-line bg-transparent px-4 py-3.5 text-sm text-fg placeholder:text-muted focus:outline-none"
            />
            <div className="max-h-72 overflow-y-auto p-1.5">
              {commands.length === 0 ? (
                <p className="px-3 py-6 text-center text-sm text-muted">
                  No matching commands.
                </p>
              ) : (
                commands.map((item, idx) => (
                  <button
                    key={item.label}
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => execute(item)}
                    className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-sm transition-colors ${
                      idx === activeIndex
                        ? "bg-raised text-fg"
                        : "text-muted hover:text-fg"
                    }`}
                  >
                    <span>
                      <span className="mr-2 font-mono text-[10px] uppercase tracking-wider text-muted">
                        {item.group}
                      </span>
                      {item.label}
                    </span>
                    {item.hint && (
                      <kbd className="rounded border border-line bg-bg px-1.5 py-0.5 font-mono text-[10px] text-muted">
                        {item.hint}
                      </kbd>
                    )}
                    {item.ext && <span className="text-xs text-muted">↗</span>}
                  </button>
                ))
              )}
            </div>
          </dialog>
        </div>
      )}
    </>
  );
}

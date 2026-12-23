"use client";

import { PROFILE } from "@/lib/data";
import { useEffect, useState } from "react";

const THOUGHTS: Array<{ text: string; href?: string }> = [
  { text: "Hi there!" },
  { text: "What's up?" },
  { text: "Thanks for stopping by." },
  { text: "I build AI agents that ship." },
  { text: "Peek at my projects", href: "#projects" },
  { text: "Let's connect!", href: "#contact" },
  { text: "Follow me on LinkedIn", href: PROFILE.linkedin },
  { text: "Say hi on X", href: PROFILE.x },
];

export function HeroBanner() {
  const [thoughtIdx, setThoughtIdx] = useState(0);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const startTimer = window.setTimeout(() => setShown(true), 1200);
    const interval = window.setInterval(() => {
      setShown(false);
      window.setTimeout(() => {
        setThoughtIdx((i) => (i + 1) % THOUGHTS.length);
        setShown(true);
      }, 320);
    }, 3200);
    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(interval);
    };
  }, []);

  const current = THOUGHTS[thoughtIdx];
  const isExt = Boolean(current.href && /^https?:/.test(current.href));

  return (
    <header>
      {/* 16/5.9 video banner matching adityawagh.online */}
      <div className="relative aspect-[16/6.4] overflow-hidden rounded-[16px] border border-line bg-[#0b0c10] sm:aspect-[16/5.9]">
        <video
          src="/banner.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          controls={false}
          disablePictureInPicture
          disableRemotePlayback
          controlsList="nodownload nofullscreen noremoteplayback"
          tabIndex={-1}
          aria-hidden="true"
          className="bg-video h-full w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
        />
        <span className="absolute right-3 top-3 rounded-full border border-white/20 bg-black/35 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-white/90 backdrop-blur-sm">
          {PROFILE.location}
        </span>
      </div>

      {/* Overlapping circular avatar + Playfair signature name + social row */}
      <div className="flex items-end gap-3.5 px-2 sm:gap-5 sm:px-3">
        <div className="relative z-10 -mt-16 shrink-0 sm:-mt-20">
          <button
            type="button"
            onClick={() => {
              setShown(false);
              window.setTimeout(() => {
                setThoughtIdx((i) => (i + 1) % THOUGHTS.length);
                setShown(true);
              }, 120);
            }}
            aria-label="Say hi"
            className="block cursor-pointer rounded-full transition-transform active:scale-[0.97]"
          >
            <img
              src="/Photo.gif"
              alt={PROFILE.name}
              className="h-[6.75rem] w-[6.75rem] rounded-full border-[3px] border-bg bg-raised object-cover object-[50%_20%] ring-2 ring-[#d4a537] sm:h-36 sm:w-36"
            />
          </button>

          {/* Animated thought bubble */}
          <div
            aria-live="polite"
            className={`thought absolute bottom-[88%] left-[78%] z-20 sm:bottom-[86%] sm:left-[82%] ${
              shown ? "thought-on" : "thought-off"
            }`}
          >
            <div className="relative whitespace-nowrap rounded-[14px] border border-line bg-surface px-3 py-1.5 text-[12.5px] font-medium text-fg shadow-[0_8px_24px_-10px_rgb(0_0_0/0.45)] sm:text-[13px]">
              {current.href ? (
                <a
                  href={current.href}
                  {...(isExt
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="transition-colors hover:text-accent"
                >
                  {current.text}{" "}
                  <span aria-hidden="true">{isExt ? "↗" : "→"}</span>
                </a>
              ) : (
                current.text
              )}
            </div>
            <span
              aria-hidden="true"
              className="absolute -bottom-2.5 left-2 h-2.5 w-2.5 rounded-full border border-line bg-surface"
            />
            <span
              aria-hidden="true"
              className="absolute -bottom-[1.15rem] -left-0.5 h-1.5 w-1.5 rounded-full border border-line bg-surface"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1 pb-1.5 sm:pb-3">
          <h1 className="sign sign-draw pt-1 text-[2rem] leading-[1.05] text-fg sm:text-[2.75rem]">
            {PROFILE.name}
          </h1>
          <p className="mt-1.5 font-mono text-[12.5px] text-muted sm:text-[13.5px]">
            {PROFILE.role} · {PROFILE.location}
          </p>
          <div className="mt-2.5 flex items-center gap-2.5 text-fg">
            <a
              href={PROFILE.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              title="X"
              className="flex items-center transition-opacity hover:opacity-75"
            >
              <span className="sr-only">X</span>
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-[18px] w-[18px]"
                aria-hidden="true"
              >
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <span
              aria-hidden="true"
              className="select-none text-sm text-muted/60"
            >
              /
            </span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex items-center transition-opacity hover:opacity-75"
            >
              <span className="sr-only">LinkedIn</span>
              <svg
                viewBox="0 0 24 24"
                className="h-[19px] w-[19px]"
                aria-hidden="true"
              >
                <rect width="24" height="24" rx="4.5" fill="#0A66C2" />
                <path
                  d="M7.5 10v7.5M7.5 7v.01M11.5 17.5V10m0 3.2c0-2 1.2-3.2 2.8-3.2 1.5 0 2.7 1.1 2.7 3.1v4.4"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </a>
            <span
              aria-hidden="true"
              className="select-none text-sm text-muted/60"
            >
              /
            </span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              title="GitHub"
              className="flex items-center transition-opacity hover:opacity-75"
            >
              <span className="sr-only">GitHub</span>
              <svg
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-[19px] w-[19px]"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                />
              </svg>
            </a>
            <span
              aria-hidden="true"
              className="select-none text-sm text-muted/60"
            >
              /
            </span>
            <a
              href={`mailto:${PROFILE.email}`}
              aria-label="Email"
              title="Email"
              className="flex items-center transition-opacity hover:opacity-75"
            >
              <span className="sr-only">Email</span>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-[20px] w-[20px]"
                aria-hidden="true"
              >
                <rect x="3" y="5" width="18" height="14" rx="2.5" />
                <path d="M3.8 6.8l8.2 6.2 8.2-6.2" />
              </svg>
            </a>
          </div>
        </div>
      </div>

      {/* Status + CTA bar right below header */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-y border-line px-1 py-3">
        <p className="flex items-center gap-2 text-[13px] font-medium text-ok">
          <span className="relative flex h-2 w-2">
            <span className="ping absolute inline-flex h-full w-full rounded-full bg-ok opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-ok" />
          </span>
          {PROFILE.status}
        </p>
        <div className="flex items-center gap-2">
          <a
            href="#contact"
            className="btn btn-primary px-3.5 py-1.5 text-[13px]"
          >
            Let&apos;s talk
          </a>
        </div>
      </div>
    </header>
  );
}

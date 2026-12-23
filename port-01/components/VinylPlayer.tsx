"use client";

import { useState } from "react";

export function VinylPlayer() {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="frame mt-8 rounded-[16px] bg-surface p-4 sm:p-5">
      <span className="x tl" />
      <span className="x tr" />
      <span className="x bl" />
      <span className="x br" />

      <div className="flex items-center gap-4">
        {/* Spinning vinyl record with subtle red groove + tonearm */}
        <div className="relative h-14 w-14 shrink-0 sm:h-16 sm:w-16">
          <div
            className={`vinyl relative h-full w-full rounded-full ${
              playing ? "is-spinning" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-[14%] rounded-full border border-accent/50"
            />
            <span
              aria-hidden="true"
              className="absolute inset-[36%] rounded-full bg-accent/90"
            />
            <span
              aria-hidden="true"
              className="absolute inset-[46%] rounded-full bg-bg"
            />
          </div>
          {/* Tonearm */}
          <span
            aria-hidden="true"
            className={`tonearm pointer-events-none absolute -right-1 top-1 h-8 w-[2px] origin-top rounded-full bg-muted/80 ${
              playing ? "is-on" : ""
            }`}
          />
        </div>

        <div className="min-w-0 flex-1">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
            {playing ? "Now spinning" : "On rotation"}
          </p>
          <p className="mt-0.5 truncate text-[14px] font-medium text-fg">
            11K · Seedhe Maut
          </p>
          <p className="truncate text-[12px] text-muted">
            Late-night build playlist · Bengaluru
          </p>
        </div>

        <button
          type="button"
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause vinyl" : "Play vinyl"}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-accent text-white transition-transform hover:scale-105 active:scale-95"
        >
          {playing ? (
            <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <rect x="6" y="5" width="4" height="14" rx="1" />
              <rect x="14" y="5" width="4" height="14" rx="1" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              fill="currentColor"
              className="ml-0.5 h-4 w-4"
            >
              <path d="M8 5.14v14l11-7-11-7Z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  );
}

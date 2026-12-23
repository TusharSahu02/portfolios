"use client";

import { useState } from "react";
import { STACK_CATEGORIES } from "@/lib/data";

export function StackSection() {
  const [activeId, setActiveId] = useState<string>("all");

  const visibleCategories =
    activeId === "all"
      ? STACK_CATEGORIES
      : STACK_CATEGORIES.filter((c) => c.id === activeId);

  const totalTools = STACK_CATEGORIES.reduce(
    (sum, c) => sum + c.items.length,
    0
  );

  return (
    <div className="frame rounded-[16px] bg-surface p-5 sm:p-6">
      <span className="x tl" />
      <span className="x tr" />
      <span className="x bl" />
      <span className="x br" />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="label">Stack</h2>
        <span className="font-mono text-[11px] text-muted">
          {STACK_CATEGORIES.length} domains · {totalTools} tools
        </span>
      </div>

      {/* Category filter tabs */}
      <div className="no-scrollbar mt-4 flex gap-1.5 overflow-x-auto pb-1">
        <button
          type="button"
          onClick={() => setActiveId("all")}
          className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
            activeId === "all"
              ? "border-accent bg-accent/15 text-accent"
              : "border-line bg-bg text-muted hover:text-fg"
          }`}
        >
          All
        </button>
        {STACK_CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setActiveId(category.id)}
            className={`shrink-0 rounded-lg border px-2.5 py-1 font-mono text-[11px] transition-colors ${
              activeId === category.id
                ? "border-accent bg-accent/15 text-accent"
                : "border-line bg-bg text-muted hover:text-fg"
            }`}
          >
            {category.title.split(" ")[0]}
          </button>
        ))}
      </div>

      {/* Categorized grid */}
      <div
        className={`mt-4 grid grid-cols-1 gap-3 ${
          activeId === "all" ? "sm:grid-cols-2" : ""
        }`}
      >
        {visibleCategories.map((category, idx) => (
          <div
            key={category.id}
            className="rounded-xl border border-line bg-bg/60 p-4 transition-colors hover:border-accent/40"
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-fg">
                <span className="text-accent">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <span>{category.title}</span>
              </h3>
              <span className="font-mono text-[10px] text-muted">
                {category.items.length}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {category.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md border border-line bg-surface px-2 py-0.5 font-mono text-[11px] text-fg/85 transition-colors hover:border-accent/50 hover:text-fg"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

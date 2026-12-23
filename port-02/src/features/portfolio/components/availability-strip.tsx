"use client"

import { CopyButton } from "@/components/copy-button"
import { Panel, PanelContent } from "./panel"

export function AvailabilityStrip() {
  const email = "tusharsahu.dev@gmail.com"

  return (
    <Panel>
      <PanelContent className="flex flex-wrap items-center justify-between gap-3 py-3.5 text-sm">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs text-muted-foreground">
          <span className="inline-block size-2 rounded-full bg-emerald-500" />
          <span className="text-foreground">Open to builds</span>
          <span aria-hidden>·</span>
          <span>Focus: AI Agents, MCP, Full-Stack</span>
          <span aria-hidden>·</span>
          <span>Bengaluru / Remote</span>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={`mailto:${email}`}
            className="link-underline font-mono text-xs text-foreground"
          >
            {email}
          </a>
          <CopyButton
            value={email}
            size="icon-xs"
            variant="ghost"
            className="rounded-md border-none text-muted-foreground [&_svg:not([class*='size-'])]:size-3.5"
            aria-label="Copy email"
          />
        </div>
      </PanelContent>
    </Panel>
  )
}

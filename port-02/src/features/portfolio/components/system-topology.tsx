import { ArrowRightIcon } from "lucide-react"

import { Panel, PanelContent, PanelHeader, PanelTitle } from "./panel"
import { PanelTitleCopy } from "./panel-title-copy"

const ID = "architecture"

const NODES = [
  {
    step: "01",
    title: "Client UI",
    detail: "Next.js · React · Tailwind",
  },
  {
    step: "02",
    title: "API / Proxy",
    detail: "Node.js · FastAPI · Auth",
  },
  {
    step: "03",
    title: "MCP Server",
    detail: "Typed tools · Schema validation",
  },
  {
    step: "04",
    title: "Agent Layer",
    detail: "LangGraph · Langflow · n8n",
  },
  {
    step: "05",
    title: "Observability",
    detail: "Prometheus · Grafana · PostHog",
  },
]

export function SystemTopology() {
  return (
    <Panel id={ID}>
      <PanelHeader>
        <PanelTitle>
          <a href={`#${ID}`}>Architecture</a>
          <PanelTitleCopy id={ID} />
        </PanelTitle>
      </PanelHeader>

      <PanelContent>
        <ol className="grid gap-3 sm:grid-cols-5">
          {NODES.map((node, index) => (
            <li key={node.step} className="relative flex flex-col gap-1">
              <div className="flex flex-1 flex-col gap-1 border border-line bg-zinc-50/70 p-3 dark:bg-zinc-900/60">
                <span className="font-mono text-[0.625rem]/4 tracking-wider text-muted-foreground">
                  {node.step}
                </span>
                <span className="text-sm font-medium">{node.title}</span>
                <span className="font-mono text-[0.6875rem]/4 text-muted-foreground">
                  {node.detail}
                </span>
              </div>

              {index < NODES.length - 1 && (
                <ArrowRightIcon
                  className="pointer-events-none absolute top-1/2 -right-3 z-1 hidden size-3 -translate-y-1/2 text-muted-foreground/70 sm:block"
                  aria-hidden
                />
              )}
            </li>
          ))}
        </ol>
      </PanelContent>
    </Panel>
  )
}

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { Panel } from "@/features/portfolio/components/panel"
import { STATS } from "@/features/portfolio/data/numbers"

const ID = "numbers"

export function Numbers() {
  return (
    <Panel id={ID}>
      <div className="h-px" />
      <div className="stripe-divider" />
      <div className="screen-line-bottom h-px" />

      <div className="flex items-center justify-center py-4">
        <h2 className="text-center text-sm/none font-medium tracking-wide text-muted-foreground uppercase">
          Engineering impact
        </h2>
      </div>

      <div className="screen-line-bottom h-px" />

      <dl className="grid gap-4 p-4">
        {STATS.map((stat) => (
          <Stat
            key={stat.label}
            label={stat.label}
            value={stat.value}
            detail={stat.detail}
          />
        ))}
      </dl>
    </Panel>
  )
}

function Stat({
  label,
  value,
  detail,
}: {
  label: string
  value: string
  detail: string
}) {
  return (
    <div className="flex items-baseline gap-2">
      <dt className="flex flex-1 items-baseline gap-2 text-sm/4 after:flex-1 after:translate-y-0.75 after:border-b after:border-dashed after:border-line">
        {label}
      </dt>
      <dd className="text-sm/4 font-medium tabular-nums">
        <Tooltip>
          <TooltipTrigger render={<span tabIndex={0} />}>
            {value}
          </TooltipTrigger>
          <TooltipContent>
            <p>{detail}</p>
          </TooltipContent>
        </Tooltip>
      </dd>
    </div>
  )
}

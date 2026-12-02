import { useId } from "react"
import { decayTicks } from "./core/rt60"
import type English from "./messages/en.json"

const axisLevels = [0, -20, -40, -60]
const models = [
  { key: "sabine", color: "text-sky-700 dark:text-sky-300", dash: undefined },
  { key: "eyring", color: "text-amber-700 dark:text-amber-300", dash: "6 5" },
] as const

export function DecayChart({
  estimates,
  labels: m,
  format,
}: {
  estimates: { sabine: number; eyring: number }
  labels: typeof English
  format: (value: number) => string
}) {
  const id = useId()
  const ticks = decayTicks(estimates.sabine)
  const right = ticks[4]
  return (
    <figure aria-labelledby={id} className="grid gap-2">
      <figcaption id={id} className="text-sm font-semibold">
        {m.decay}
      </figcaption>
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span>{m.levelAxis}</span>
        <div className="flex flex-wrap gap-x-3 gap-y-1">
          {models.map((model) => (
            <span key={model.key} className="inline-flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className={`w-5 border-t-2 border-current ${model.dash ? "border-dashed" : ""} ${model.color}`}
              />
              {m[model.key]}
            </span>
          ))}
        </div>
      </div>
      <div
        dir="ltr"
        className="grid grid-cols-[auto_minmax(0,1fr)] items-stretch gap-x-2"
      >
        <div
          aria-hidden="true"
          className="flex flex-col justify-between text-end text-xs text-muted-foreground tabular-nums"
        >
          {axisLevels.map((value) => (
            <span key={value}>{format(value)}</span>
          ))}
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 400 150"
          preserveAspectRatio="none"
          className="h-36 w-full overflow-visible border-s border-b bg-background sm:h-44 md:h-52"
        >
          <path
            d="M 0 0 H 400 M 0 50 H 400 M 0 100 H 400 M 100 0 V 150 M 200 0 V 150 M 300 0 V 150 M 400 0 V 150"
            className="stroke-border"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
          {models.map((model) => {
            const seconds = estimates[model.key]
            const finite = Number.isFinite(seconds)
            return (
              <line
                key={model.key}
                x1={0}
                y1={0}
                x2={finite ? 400 * (seconds / right) : 400}
                y2={finite ? 150 : 0}
                stroke="currentColor"
                className={model.color}
                strokeWidth={2.5}
                strokeDasharray={model.dash}
                vectorEffect="non-scaling-stroke"
              />
            )
          })}
        </svg>
        <span />
        <div
          aria-hidden="true"
          className="flex justify-between pt-1 text-xs text-muted-foreground tabular-nums"
        >
          {ticks.map((tick) => (
            <span key={tick}>{format(tick)}</span>
          ))}
        </div>
        <span />
        <span
          className="pt-1 text-center text-xs text-muted-foreground"
          dir="auto"
        >
          {m.timeAxis}
        </span>
      </div>
    </figure>
  )
}

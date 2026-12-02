import { cn } from "@workspace/ui/lib/utils"

import { formatFrequency } from "../core/quantities"
import { decades, responsePlot } from "../core/plot"
import type { Circuit } from "../core/response"

function ResponseChart({
  circuit,
  locale,
  marker,
  magnitude,
  phase,
  frequency,
}: {
  circuit: Circuit
  locale: string
  marker: number
  magnitude: string
  phase: string
  frequency: string
}) {
  const { points, magnitudeTicks, phaseTicks, magnitudeBounds, phaseBounds } =
    responsePlot(circuit)
  const markerX = Math.max(0, Math.min(100, marker * 100))
  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 })
  const frequencyTicks = decades.map((power) =>
    formatFrequency(circuit.corner * 10 ** power, locale, 3)
  )
  const scientificTicks = frequencyTicks.some((label) => /e[+-]/.test(label))
  return (
    <div dir="ltr">
      {(
        [
          {
            key: "magnitude",
            title: magnitude,
            ticks: magnitudeTicks,
            bounds: magnitudeBounds,
            color: "text-blue-600 dark:text-sky-400",
          },
          {
            key: "phase",
            title: phase,
            ticks: phaseTicks,
            bounds: phaseBounds,
            color: "text-violet-700 dark:text-violet-400",
          },
        ] as const
      ).map(({ key, title, ticks, bounds: [low, high], color }) => {
        const span = high - low
        const layout = (value: number) => 100 * (1 - (value - low) / span)
        const path = points
          .map(
            (point, index) =>
              `${index === 0 ? "M" : "L"}${(point.x * 100).toFixed(4)},${layout(point[key]).toFixed(4)}`
          )
          .join(" ")
        return (
          <div key={key} className="mb-4 min-w-0">
            <h3 dir="auto" className={cn("mb-3 text-sm font-medium", color)}>
              {title}
            </h3>
            <div
              aria-hidden="true"
              className="grid grid-cols-[3.75rem_minmax(0,1fr)] gap-2 pe-2"
            >
              <div className="relative h-32 sm:h-35">
                {ticks.map((tick) => (
                  <span
                    key={tick}
                    className="absolute end-0 -translate-y-1/2 font-mono text-xs whitespace-nowrap text-muted-foreground"
                    style={{ top: `${layout(tick)}%` }}
                  >
                    {number.format(tick)}
                  </span>
                ))}
              </div>
              <svg
                aria-hidden="true"
                className="h-32 w-full overflow-visible sm:h-35"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
              >
                {ticks.map((tick) => (
                  <line
                    key={tick}
                    x1="0"
                    x2="100"
                    y1={layout(tick)}
                    y2={layout(tick)}
                    vectorEffect="non-scaling-stroke"
                    className="stroke-border"
                  />
                ))}
                {decades.map((value, i) => (
                  <line
                    key={value}
                    x1={25 * i}
                    x2={25 * i}
                    y1="0"
                    y2="100"
                    vectorEffect="non-scaling-stroke"
                    className={
                      i === 2 ? "stroke-muted-foreground" : "stroke-border"
                    }
                    strokeDasharray={i === 2 ? "3 4" : undefined}
                  />
                ))}
                <path
                  d={path}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  vectorEffect="non-scaling-stroke"
                  className={color}
                />
                {marker >= -1e-10 && marker <= 1 + 1e-10 && (
                  <line
                    x1={markerX}
                    x2={markerX}
                    y1="0"
                    y2="100"
                    vectorEffect="non-scaling-stroke"
                    strokeWidth="1.5"
                    className="stroke-foreground/65"
                  />
                )}
              </svg>
            </div>
          </div>
        )
      })}
      <div
        aria-hidden="true"
        className="relative ms-[4.25rem] me-2 h-4 text-xs whitespace-nowrap text-muted-foreground"
      >
        {frequencyTicks.map((label, i) => (
          <span
            key={decades[i]}
            style={{ left: `${25 * i}%` }}
            className={cn(
              "absolute",
              i === 4 ? "-translate-x-full" : i > 0 && "-translate-x-1/2",
              i % 2 === 1 &&
                (scientificTicks
                  ? "invisible min-[620px]:visible"
                  : "invisible min-[520px]:visible"),
              i === 2 && scientificTicks && "invisible min-[390px]:visible"
            )}
          >
            {label}
          </span>
        ))}
      </div>
      <p dir="auto" className="mt-1 text-center text-xs text-muted-foreground">
        {frequency}
      </p>
    </div>
  )
}

export { ResponseChart }

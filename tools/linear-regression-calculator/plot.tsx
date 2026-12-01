import { Decimal } from "decimal.js"

import { predict } from "./core/regression"
import { formatNumber } from "./format"
import type { Fit, Point } from "./core/regression"

function RegressionPlot({
  fit,
  points,
  lang,
  label,
  observations,
  fittedLine,
}: {
  fit: Fit
  points: readonly Point[]
  lang: string
  label: string
  observations: string
  fittedLine: string
}) {
  const startY = predict(fit, fit.minX)
  const endY = predict(fit, fit.maxX)
  let minY = Decimal.min(startY, endY)
  let maxY = Decimal.max(startY, endY)
  for (const { y } of points) {
    minY = Decimal.min(minY, y)
    maxY = Decimal.max(maxY, y)
  }
  const width = fit.maxX.minus(fit.minX)
  const height = maxY.minus(minY)
  const flatY = height.isZero()
  const yPosition = (y: Decimal) =>
    flatY ? 50 : (1 - y.minus(minY).div(height).toNumber()) * 100
  const lineStart = yPosition(startY)
  // The plotting area is twice as wide as it is tall.
  const verticalChange = (yPosition(endY) - lineStart) / 200

  return (
    <figure className="grid min-w-0 gap-3 border-t pt-4">
      <div
        role="img"
        aria-label={label}
        dir="ltr"
        className="grid min-w-0 grid-cols-[auto_minmax(0,1fr)] gap-2 text-xs text-muted-foreground"
      >
        <div
          aria-hidden="true"
          className="flex flex-col items-end justify-between text-right tabular-nums"
        >
          <span>{flatY ? "" : formatNumber(maxY, lang, 4)}</span>
          <span>{flatY ? `Y ${formatNumber(minY, lang, 4)}` : "Y"}</span>
          <span>{flatY ? "" : formatNumber(minY, lang, 4)}</span>
        </div>
        <div
          aria-hidden="true"
          className="relative aspect-[2/1] border bg-background bg-[linear-gradient(to_right,var(--color-border)_1px,transparent_1px),linear-gradient(to_bottom,var(--color-border)_1px,transparent_1px)] bg-[length:25%_25%]"
        >
          <div
            className="absolute left-0 h-0.5 origin-left bg-chart-2"
            style={{
              top: `${lineStart}%`,
              width: `${Math.hypot(1, verticalChange) * 100}%`,
              transform: `translateY(-50%) rotate(${Math.atan(verticalChange)}rad)`,
            }}
          />
          {points.map(({ x, y }, index) => (
            <span
              key={index}
              className="absolute size-2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-background bg-foreground"
              style={{
                left: `${x.minus(fit.minX).div(width).toNumber() * 100}%`,
                top: `${yPosition(y)}%`,
              }}
            />
          ))}
        </div>
        <div
          aria-hidden="true"
          className="col-start-2 flex justify-between gap-2 tabular-nums"
        >
          <span>{formatNumber(fit.minX, lang, 4)}</span>
          <span>X</span>
          <span>{formatNumber(fit.maxX, lang, 4)}</span>
        </div>
      </div>
      <figcaption className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-2">
          <span
            className="size-2 rounded-full bg-foreground"
            aria-hidden="true"
          />
          {observations}
        </span>
        <span className="inline-flex items-center gap-2">
          <span className="h-0.5 w-4 bg-chart-2" aria-hidden="true" />
          {fittedLine}
        </span>
      </figcaption>
    </figure>
  )
}

export { RegressionPlot }

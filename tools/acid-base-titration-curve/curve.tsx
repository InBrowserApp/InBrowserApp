import { useMemo } from "react"

import { equivalenceStep, finalStep, type Point } from "./core/titration"

const phTicks = [14, 12, 10, 8, 6, 4, 2, 0]
const volumeTicks = [0, 0.5, 1, 1.5, 2].map((ratio) => ratio * equivalenceStep)
const x = (index: number) => (100 * index) / finalStep
const y = (ph: number) => (100 * (14 - ph)) / 14

export function Curve({
  points,
  position,
  lang,
  label,
  volumeLabel,
  onSeek,
}: {
  points: readonly Point[] | null
  position: number
  lang: string
  label: string
  volumeLabel: string
  onSeek: (position: number) => void
}) {
  const values = useMemo(
    () =>
      points
        ?.map(({ ph }, index) => `${x(index).toFixed(4)},${y(ph).toFixed(4)}`)
        .join(" "),
    [points]
  )
  const volumeFormat = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 3,
    notation:
      (points?.[finalStep]?.volume ?? 0) >= 1000 ? "compact" : "standard",
  })
  const phFormat = new Intl.NumberFormat(lang)
  const point = points?.[position]
  const equivalent = points?.[equivalenceStep]

  return (
    <div
      dir="ltr"
      role="img"
      aria-label={label}
      className="min-w-0 rounded-lg border bg-muted/20 px-3 py-2.5 sm:px-4 sm:py-3"
    >
      <div aria-hidden="true">
        <p className="mb-3 text-xs font-medium text-muted-foreground">pH</p>
        <div className="relative ms-8 me-4 h-48 sm:h-64">
          <div
            className={
              points ? "absolute inset-0 cursor-crosshair" : "absolute inset-0"
            }
            data-titration-plot
            onPointerUp={(event) => {
              if (event.button !== 0 || !points) return
              const { left, width } =
                event.currentTarget.getBoundingClientRect()
              const step = Math.round(
                (finalStep * (event.clientX - left)) / width
              )
              onSeek(Math.min(finalStep, Math.max(0, step)))
            }}
          >
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="size-full overflow-visible"
            >
              {phTicks.map((tick) => (
                <line
                  key={tick}
                  x1="0"
                  x2="100"
                  y1={y(tick)}
                  y2={y(tick)}
                  className="stroke-border"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
              <line
                x1="0"
                x2="0"
                y1="0"
                y2="100"
                className="stroke-border"
                vectorEffect="non-scaling-stroke"
              />
              {equivalent && (
                <line
                  x1={x(equivalenceStep)}
                  x2={x(equivalenceStep)}
                  y1="0"
                  y2="100"
                  className="stroke-muted-foreground"
                  strokeDasharray="4 4"
                  vectorEffect="non-scaling-stroke"
                />
              )}
              <polyline
                points={values}
                fill="none"
                strokeWidth="2"
                className="stroke-teal-700 dark:stroke-teal-300"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            {equivalent && (
              <span
                className="pointer-events-none absolute size-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-muted-foreground bg-background"
                style={{
                  left: `${x(equivalenceStep)}%`,
                  top: `${y(equivalent.ph)}%`,
                }}
              />
            )}
            {point && (
              <span
                className="pointer-events-none absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-background bg-teal-700 shadow-sm dark:bg-teal-300"
                style={{ left: `${x(position)}%`, top: `${y(point.ph)}%` }}
              />
            )}
          </div>
          {phTicks.map((tick) => (
            <span
              key={tick}
              className="absolute end-full me-2 -translate-y-1/2 text-xs text-muted-foreground tabular-nums"
              style={{ top: `${y(tick)}%` }}
            >
              {phFormat.format(tick)}
            </span>
          ))}
          {points &&
            volumeTicks.map((step) => (
              <span
                key={step}
                className="absolute top-full mt-1.5 -translate-x-1/2 text-xs text-muted-foreground tabular-nums"
                style={{ left: `${x(step)}%` }}
              >
                {volumeFormat.format(points[step]!.volume)}
              </span>
            ))}
        </div>
        <p
          className="mt-7 text-center text-xs text-muted-foreground"
          dir="auto"
        >
          {volumeLabel} <bdi dir="ltr">(mL)</bdi>
        </p>
      </div>
    </div>
  )
}

export function curveSvg(
  points: readonly Point[],
  lang: string,
  labels: { chart: string; addedVolume: string; equivalence: string }
) {
  const namespace = "http://www.w3.org/2000/svg"
  const svg = document.createElementNS(namespace, "svg")
  svg.setAttribute("viewBox", "0 0 720 380")
  svg.setAttribute("width", "720")
  svg.setAttribute("height", "380")
  svg.setAttribute("font-family", "system-ui, sans-serif")
  svg.setAttribute("font-size", "14")

  function add(
    name: string,
    attributes: Record<string, string | number>,
    text?: string
  ) {
    const node = document.createElementNS(namespace, name)
    for (const [attribute, value] of Object.entries(attributes)) {
      node.setAttribute(attribute, String(value))
    }
    if (text) node.textContent = text
    svg.append(node)
  }

  const px = (index: number) => 54 + 6.25 * x(index)
  const py = (ph: number) => 48 + 2.7 * y(ph)
  const numbers = new Intl.NumberFormat(lang, { maximumSignificantDigits: 3 })
  add("title", {}, labels.chart)
  add("rect", { width: 720, height: 380, fill: "white" })
  add("text", { x: 27, y: 26 }, "pH")
  for (const tick of phTicks) {
    add("line", {
      x1: px(0),
      x2: px(finalStep),
      y1: py(tick),
      y2: py(tick),
      stroke: "#c9d1d8",
    })
    add(
      "text",
      { x: 44, y: py(tick) + 5, "text-anchor": "end" },
      numbers.format(tick)
    )
  }
  add("line", {
    x1: px(0),
    x2: px(0),
    y1: py(0),
    y2: py(14),
    stroke: "#526169",
  })
  for (const tick of volumeTicks) {
    add(
      "text",
      { x: px(tick), y: 338, "text-anchor": "middle" },
      numbers.format(points[tick]!.volume)
    )
  }
  add("line", {
    x1: px(equivalenceStep),
    x2: px(equivalenceStep),
    y1: py(0),
    y2: py(14),
    stroke: "#526169",
    "stroke-dasharray": "5 5",
  })
  add(
    "text",
    { x: px(equivalenceStep), y: 30, "text-anchor": "middle" },
    labels.equivalence
  )
  add("polyline", {
    points: points
      .map(({ ph }, index) => `${px(index).toFixed(3)},${py(ph).toFixed(3)}`)
      .join(" "),
    fill: "none",
    stroke: "#0f766e",
    "stroke-width": 2,
  })
  add(
    "text",
    { x: 360, y: 365, "text-anchor": "middle" },
    `${labels.addedVolume} (mL)`
  )
  return new Blob([new XMLSerializer().serializeToString(svg)], {
    type: "image/svg+xml",
  })
}

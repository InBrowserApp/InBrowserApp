import { useId, useMemo, type Ref } from "react"
import { frequencyScale } from "./core/scale"
import { magnitudePlot, smithPlot } from "./chart-geometry"
import type { Network, Trace } from "./core/touchstone"
import type { Messages } from "./types"

const colors: Record<Trace, string> = {
  S11: "#1876c1",
  S21: "#c4501b",
  S12: "#147e6a",
  S22: "#8550ac",
}

type ChartKind = "magnitude" | "smith"

function Legend({
  indices,
  network,
  width,
  y,
}: {
  indices: number[]
  network: Network
  width: number
  y: number
}) {
  const step = Math.min(74, (width - 24) / indices.length)
  return (
    <g transform={`translate(${(width - step * indices.length) / 2 + 5} ${y})`}>
      {indices.map((index, order) => {
        const trace = network.traces[index]!
        return (
          <g key={trace} transform={`translate(${order * step} 0)`}>
            <path
              d="M0,-4h15"
              stroke={colors[trace]}
              strokeWidth="3"
              strokeLinecap="round"
            />
            <text x="22" y="0" direction="ltr" fontSize="13">
              {trace}
            </text>
          </g>
        )
      })}
    </g>
  )
}

export function PlotChart({
  kind,
  network,
  selected,
  marker,
  m,
  lang,
  width,
  svgRef,
}: {
  kind: ChartKind
  network: Network
  selected: Trace[]
  marker: number
  m: Messages
  lang: string
  width: number
  svgRef: Ref<SVGSVGElement>
}) {
  const clip = useId()
  const height = Math.min(440, width + 60)
  const indices = useMemo(
    () => selected.map((trace) => network.traces.indexOf(trace)),
    [selected, network]
  )
  const response = useMemo(
    () =>
      kind === "magnitude"
        ? magnitudePlot(network, indices, width, height)
        : undefined,
    [kind, network, indices, width, height]
  )
  const smith = useMemo(
    () =>
      kind === "smith" ? smithPlot(network, indices, width, height) : undefined,
    [kind, network, indices, width, height]
  )
  const plot = response ?? smith!
  const valueFormat = new Intl.NumberFormat(lang, {
    maximumSignificantDigits: 8,
  })
  const { unit, scale } = frequencyScale(network.points.at(-1)!.hz)
  const title = kind === "magnitude" ? m.magnitudeDb : m.smith
  const tickCount = width < 520 ? 3 : 5
  const xTicks =
    response &&
    (response.start === response.end
      ? [response.start]
      : Array.from(
          { length: tickCount + 1 },
          (_, i) =>
            response.start + (response.end - response.start) * (i / tickCount)
        ))
  return (
    <svg
      ref={svgRef}
      role="img"
      aria-label={title}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      xmlns="http://www.w3.org/2000/svg"
      fontFamily="system-ui, sans-serif"
      fontSize="13"
      fill="var(--plot-ink)"
      className="block h-auto w-full rounded-lg border [--plot-bg:#fff] [--plot-grid:#d9e1e9] [--plot-ink:#273649] dark:[--plot-bg:#171717] dark:[--plot-grid:#474747] dark:[--plot-ink:#e4e4e7]"
    >
      <title>{title}</title>
      <rect width={width} height={height} fill="var(--plot-bg)" />
      <text
        x={width / 2}
        y={24}
        textAnchor="middle"
        fontSize="15"
        fontWeight="600"
      >
        {title}
      </text>
      {response && xTicks && (
        <>
          {response.ticks.map((value) => (
            <g key={value}>
              <line
                x1={response.left}
                x2={response.right}
                y1={response.y(value)}
                y2={response.y(value)}
                stroke="var(--plot-grid)"
              />
              <text
                x={response.left - 8}
                y={response.y(value) + 4}
                textAnchor="end"
                direction="ltr"
              >
                {valueFormat.format(value)}
              </text>
            </g>
          ))}
          {xTicks.map((value) => (
            <g key={value}>
              <line
                x1={response.x(value)}
                x2={response.x(value)}
                y1={response.top}
                y2={response.bottom}
                stroke="var(--plot-grid)"
              />
              <text
                x={response.x(value)}
                y={response.bottom + 19}
                textAnchor={
                  value === response.start && xTicks.length > 1
                    ? "start"
                    : value === response.end && xTicks.length > 1
                      ? "end"
                      : "middle"
                }
                direction="ltr"
              >
                {valueFormat.format(value / scale)}
              </text>
            </g>
          ))}
          <text x={width / 2} y={response.bottom + 42} textAnchor="middle">
            {m.frequencyAxis.replace("{unit}", unit)}
          </text>
          <line
            x1={response.x(network.points[marker]!.hz)}
            x2={response.x(network.points[marker]!.hz)}
            y1={response.top}
            y2={response.bottom}
            stroke="var(--plot-ink)"
            strokeOpacity="0.42"
            strokeDasharray="4 4"
          />
        </>
      )}
      {smith && (
        <>
          <defs>
            <clipPath id={clip}>
              <circle cx={smith.cx} cy={smith.cy} r={smith.radius} />
            </clipPath>
          </defs>
          <g fill="none" stroke="var(--plot-grid)" clipPath={`url(#${clip})`}>
            {[0.2, 0.5, 1, 2, 5].map((r) => (
              <circle
                key={r}
                cx={smith.cx + (r * smith.radius) / (1 + r)}
                cy={smith.cy}
                r={smith.radius / (1 + r)}
              />
            ))}
            {[-5, -2, -1, -0.5, -0.2, 0.2, 0.5, 1, 2, 5].map((x) => (
              <circle
                key={x}
                cx={smith.cx + smith.radius}
                cy={smith.cy - smith.radius / x}
                r={smith.radius / Math.abs(x)}
              />
            ))}
            <line
              x1={smith.cx - smith.radius}
              x2={smith.cx + smith.radius}
              y1={smith.cy}
              y2={smith.cy}
            />
          </g>
          <circle
            cx={smith.cx}
            cy={smith.cy}
            r={smith.radius}
            fill="none"
            stroke="var(--plot-grid)"
          />
          <circle cx={smith.cx} cy={smith.cy} r="2" fill="var(--plot-ink)" />
        </>
      )}
      {indices.map((trace, index) => {
        const name = network.traces[trace]!
        const [x, y] = plot.point(marker, trace)
        return (
          <g key={name} fill="none" stroke={colors[name]}>
            <path
              d={plot.paths[index]}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {Number.isFinite(y) && (
              <circle
                cx={x}
                cy={y}
                r="4"
                fill={colors[name]}
                stroke="var(--plot-bg)"
                strokeWidth="1.5"
              />
            )}
          </g>
        )
      })}
      <Legend
        indices={indices}
        network={network}
        width={width}
        y={height - 19}
      />
    </svg>
  )
}

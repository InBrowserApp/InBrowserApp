import { frame, graphHeight, graphWidth } from "./graph"
import type { graphLayout } from "./graph"
import type { RefObject } from "react"

type Plot = ReturnType<typeof graphLayout>
const center = (frame.left + frame.right) / 2

function formatsFor(ticks: { value: number }[], lang: string) {
  const magnitude = Math.max(...ticks.map(({ value }) => Math.abs(value)))
  const step = Math.abs((ticks[1]?.value ?? 0) - (ticks[0]?.value ?? 0))
  const precision =
    step && magnitude ? Math.ceil(Math.log10(magnitude / step)) + 2 : 4
  return new Intl.NumberFormat(lang, {
    maximumSignificantDigits: Math.min(15, Math.max(4, precision)),
    notation:
      magnitude >= 1e6 || (magnitude > 0 && magnitude < 1e-3)
        ? "scientific"
        : "standard",
    useGrouping: false,
  }).format
}

function shortLabel(label: string, max: number) {
  const characters = Array.from(label)
  return characters.length <= max
    ? label
    : characters.slice(0, max - 1).join("") + "…"
}

export function ErrorBarChart({
  svg,
  chart,
  name,
  title,
  xLabel,
  yLabel,
  errorLabel,
  lang,
}: {
  svg: RefObject<SVGSVGElement | null>
  chart: Plot
  name: string
  title: string
  xLabel: string
  yLabel: string
  errorLabel: string
  lang: string
}) {
  const formatY = formatsFor(chart.yTicks, lang)
  const formatX = formatsFor(
    chart.xTicks.filter(
      (tick): tick is { value: number; position: number } =>
        typeof tick.value === "number"
    ),
    lang
  )
  const xLimit = chart.xTicks.length <= 4 ? 22 : 12

  return (
    <svg
      ref={svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${graphWidth} ${graphHeight}`}
      width={graphWidth}
      height={graphHeight}
      role="img"
      aria-label={name}
      lang={lang}
      className="block h-auto w-full"
      fontFamily="system-ui, sans-serif"
      direction="ltr"
    >
      <title>{title || name}</title>
      <desc>{`${xLabel} · ${yLabel} · ${errorLabel}`}</desc>
      <rect width={graphWidth} height={graphHeight} fill="#fff" />
      {title && (
        <text
          x={center}
          y="34"
          textAnchor="middle"
          fill="#18263b"
          fontSize="25"
          fontWeight="650"
          unicodeBidi="plaintext"
        >
          <title>{title}</title>
          {shortLabel(title, 57)}
        </text>
      )}
      <g stroke="#e1e8ef">
        {chart.yTicks.map(({ value, position }, index) => (
          <line
            key={index}
            x1={frame.left}
            x2={frame.right}
            y1={position}
            y2={position}
            stroke={value === 0 ? "#a8b8c9" : undefined}
          />
        ))}
      </g>
      <path
        d={`M${frame.left} ${frame.top} V${frame.bottom} H${frame.right}`}
        fill="none"
        stroke="#4a5d73"
        strokeWidth="1.6"
      />
      <g fill="#35485d" fontSize="17">
        {chart.yTicks.map(({ value, position }, index) => {
          const label = formatY(value === 0 ? 0 : value)
          return (
            <text
              key={index}
              x={frame.left - 11}
              y={position + 5}
              textAnchor="end"
              textLength={label.length > 9 ? 63 : undefined}
              lengthAdjust="spacingAndGlyphs"
            >
              {label}
            </text>
          )
        })}
        {chart.xTicks.map(({ value, position }, index) => {
          const label = typeof value === "number" ? formatX(value) : value
          return (
            <g key={index}>
              <line
                x1={position}
                x2={position}
                y1={frame.bottom}
                y2={frame.bottom + 5}
                stroke="#4a5d73"
              />
              <text
                x={position}
                y={frame.bottom + 24}
                textAnchor="middle"
                unicodeBidi="plaintext"
              >
                <title>{label}</title>
                {shortLabel(label, xLimit)}
              </text>
            </g>
          )
        })}
      </g>
      <g fill="#18263b" fontSize="20" fontWeight="600" textAnchor="middle">
        <text x={center} y={frame.bottom + 55} unicodeBidi="plaintext">
          <title>{xLabel}</title>
          {shortLabel(xLabel, 60)}
        </text>
        <text
          transform={`translate(25 ${(frame.top + frame.bottom) / 2}) rotate(-90)`}
          unicodeBidi="plaintext"
        >
          <title>{yLabel}</title>
          {shortLabel(yLabel, 28)}
        </text>
      </g>
      <g
        data-error-bars=""
        stroke="#235992"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="#235992"
      >
        {chart.marks.map(({ point, cx, cy, high, low }, index) => (
          <g key={index}>
            <title>{`${point.x} · ${point.y}`}</title>
            {high !== null && low !== null && (
              <path
                d={`M${cx} ${high} V${low} M${cx - 8} ${high} h16 M${cx - 8} ${low} h16`}
                fill="none"
              />
            )}
            <circle cx={cx} cy={cy} r="5" stroke="#fff" strokeWidth="1.3" />
          </g>
        ))}
      </g>
      <g fill="#3d536d" fontSize="15" textAnchor="middle">
        <text x={center} y={graphHeight - 17} unicodeBidi="plaintext">
          <title>{errorLabel}</title>
          {shortLabel(errorLabel, 72)}
        </text>
      </g>
    </svg>
  )
}

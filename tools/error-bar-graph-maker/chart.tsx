import { graphHeight, graphWidth } from "./graph"
import type { graphLayout } from "./graph"
import type { RefObject } from "react"

type Plot = ReturnType<typeof graphLayout>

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

function fitText(text: string, space: number, size: number) {
  const estimate = Array.from(text).reduce(
    (width, character) =>
      width + (character.codePointAt(0)! >= 0x2e80 ? size : size * 0.62),
    0
  )
  return estimate > space ? space : undefined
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
  const { frame, width } = chart
  const center = (frame.left + frame.right) / 2
  const formatY = formatsFor(chart.yTicks, lang)
  const formatX = formatsFor(
    chart.xTicks.filter(
      (tick): tick is { value: number; position: number } =>
        typeof tick.value === "number"
    ),
    lang
  )
  const xTickWidth = (frame.right - frame.left) / chart.xTicks.length - 12

  return (
    <svg
      ref={svg}
      xmlns="http://www.w3.org/2000/svg"
      viewBox={`0 0 ${width} ${graphHeight}`}
      width={width}
      height={graphHeight}
      role="img"
      aria-label={name}
      lang={lang}
      className="block h-auto w-full"
      style={width > graphWidth ? { minWidth: width * 0.68 } : undefined}
      fontFamily="system-ui, sans-serif"
      direction="ltr"
    >
      <title>{title || name}</title>
      <desc>{`${xLabel} · ${yLabel} · ${errorLabel}`}</desc>
      <rect width={width} height={graphHeight} fill="#fff" />
      {title && (
        <text
          x={center}
          y="34"
          textAnchor="middle"
          fill="#18263b"
          fontSize="25"
          fontWeight="650"
          textLength={fitText(title, frame.right - frame.left, 25)}
          lengthAdjust="spacingAndGlyphs"
          unicodeBidi="plaintext"
        >
          <title>{title}</title>
          {title}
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
                textLength={fitText(label, xTickWidth, 17)}
                lengthAdjust="spacingAndGlyphs"
              >
                <title>{label}</title>
                {label}
              </text>
            </g>
          )
        })}
      </g>
      <g fill="#18263b" fontSize="20" fontWeight="600" textAnchor="middle">
        <text
          x={center}
          y={frame.bottom + 55}
          textLength={fitText(xLabel, frame.right - frame.left, 20)}
          lengthAdjust="spacingAndGlyphs"
          unicodeBidi="plaintext"
        >
          <title>{xLabel}</title>
          {xLabel}
        </text>
        <text
          transform={`translate(25 ${(frame.top + frame.bottom) / 2}) rotate(-90)`}
          unicodeBidi="plaintext"
          textLength={fitText(yLabel, frame.bottom - frame.top, 20)}
          lengthAdjust="spacingAndGlyphs"
        >
          <title>{yLabel}</title>
          {yLabel}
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
        <text
          x={center}
          y={graphHeight - 17}
          textLength={fitText(errorLabel, frame.right - frame.left, 15)}
          lengthAdjust="spacingAndGlyphs"
          unicodeBidi="plaintext"
        >
          <title>{errorLabel}</title>
          {errorLabel}
        </text>
      </g>
    </svg>
  )
}

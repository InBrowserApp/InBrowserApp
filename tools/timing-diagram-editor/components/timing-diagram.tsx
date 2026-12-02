import type { Ref } from "react"

import { buildDiagram } from "../core/diagram"
import type { Signal } from "../core/waveform"

const svgColors = {
  "var(--card)": "#ffffff",
  "var(--border)": "#d5dce6",
  "var(--foreground)": "#1a2938",
  "var(--muted-foreground)": "#4d6073",
} as const

function exportSvg(svg: SVGSVGElement) {
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.removeAttribute("class")
  for (const element of clone.querySelectorAll("[fill], [stroke]")) {
    for (const attribute of ["fill", "stroke"]) {
      const source = element.getAttribute(attribute) as
        | keyof typeof svgColors
        | null
      if (source && source in svgColors)
        element.setAttribute(attribute, svgColors[source])
    }
  }
  return new XMLSerializer().serializeToString(clone)
}

function TimingDiagram({
  signals,
  label,
  timeLabel,
  svgRef,
}: {
  signals: Signal[]
  label: string
  timeLabel: string
  svgRef: Ref<SVGSVGElement>
}) {
  const { width, height, ticks, lanes } = buildDiagram(signals)
  return (
    <svg
      ref={svgRef}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={label}
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="mx-auto block max-w-none [direction:ltr]"
      fontFamily="ui-monospace, Consolas, monospace"
    >
      <title>{label}</title>
      <rect width={width} height={height} fill="var(--card)" />
      <g stroke="var(--border)" strokeDasharray="3 5">
        {ticks.map(({ index, x }) => (
          <path key={index} d={`M${x} 32V${height - 12}`} />
        ))}
      </g>
      <g fill="var(--muted-foreground)" fontSize="11" textAnchor="middle">
        {ticks.map(({ index, x }) => (
          <text key={index} x={x} y={29}>
            {index}
          </text>
        ))}
      </g>
      <text x={12} y={14} fill="var(--muted-foreground)" fontSize="11">
        {timeLabel}
      </text>
      {lanes.map(({ name, y, known, unknown, impedance }, index) => (
        <g key={index}>
          <text
            x={12}
            y={y}
            dominantBaseline="middle"
            fill="var(--foreground)"
            fontSize="13"
            fontWeight="600"
          >
            {name}
          </text>
          <path
            d={known}
            stroke="var(--foreground)"
            strokeWidth="2"
            strokeLinejoin="round"
            fill="none"
          />
          <path
            d={unknown}
            fill="var(--muted-foreground)"
            fillOpacity="0.17"
            stroke="var(--muted-foreground)"
            strokeDasharray="2 3"
          />
          <path
            d={impedance}
            fill="none"
            stroke="var(--muted-foreground)"
            strokeWidth="2"
            strokeDasharray="5 4"
          />
        </g>
      ))}
    </svg>
  )
}

export { exportSvg, TimingDiagram }

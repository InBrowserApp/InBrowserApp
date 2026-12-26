import type { Layout } from "../core/wiring"

const positive = "#c93737"
const negative = "#2563bb"

function Terminal({ x, y, plus }: { x: number; y: number; plus?: boolean }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r="7" fill={plus ? positive : negative} />
      <path
        d={plus ? "M-4 0H4 M0 -4V4" : "M-4 0H4"}
        stroke="white"
        strokeWidth="1.7"
      />
    </g>
  )
}

function Driver({
  coil,
  width,
  index,
}: {
  coil: Layout["coil"]
  width: number
  index: number
}) {
  const dual = coil !== "svc"
  const series = coil === "coilSeries"
  const w = width / 2
  const x = w - 11
  const top = dual ? -12 : 6
  const bottom = 22
  const height = dual ? 92 : 56

  return (
    <g>
      <rect
        x={-w}
        y={-height / 2}
        width={width}
        height={height}
        rx="8"
        className="fill-muted stroke-border"
      />
      <text
        x="0"
        y={dual ? -28 : -10}
        fontSize="14"
        fontWeight="600"
        textAnchor="middle"
        fill="currentColor"
      >
        #{index}
      </text>
      <g
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        <path
          d={`M${-w - 4} 0V${top}H${-x} M${w + 4} 0V${series ? bottom : top}H${x}`}
        />
        {series && <path d={`M${x} ${top}V5H${-x}V${bottom}`} />}
        {coil === "coilParallel" && (
          <path d={`M${-x} ${top}V${bottom} M${x} ${top}V${bottom}`} />
        )}
      </g>
      {(dual ? [top, bottom] : [top]).map((y) => (
        <g key={y}>
          <path
            d={`M${-x} ${y}H-10.5 q3.5 -12 7 0 q3.5 -12 7 0 q3.5 -12 7 0 H${x}`}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <Terminal x={-x} y={y} plus />
          <Terminal x={x} y={y} />
        </g>
      ))}
    </g>
  )
}

export function Diagram({ layout, label }: { layout: Layout; label: string }) {
  const { coil, rows, columns } = layout
  const pitch = coil === "svc" ? 72 : 108
  const step = 288 / columns
  const width = Math.min(166, step - 14)
  const center = (row: number) => 32 + pitch * (row + 0.5)
  const end = center(rows - 1)
  const joint = 24 + (step - width) / 2 - 4

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 336 ${32 + rows * pitch}`}
      direction="ltr"
      className="mx-auto w-full max-w-[28rem]"
    >
      <path d={`M18 16V${end}`} stroke={positive} strokeWidth="2.5" />
      <path d={`M318 16V${end}`} stroke={negative} strokeWidth="2.5" />
      <Terminal x={18} y={16} plus />
      <Terminal x={318} y={16} />
      {Array.from({ length: rows }, (_, row) => (
        <g key={row} transform={`translate(0 ${center(row)})`}>
          <path d={`M18 0H${joint}`} stroke={positive} strokeWidth="2.5" />
          <path
            d={`M318 0H${336 - joint}`}
            stroke={negative}
            strokeWidth="2.5"
          />
          <circle cx="18" r="3.5" fill={positive} />
          <circle cx="318" r="3.5" fill={negative} />
          {Array.from({ length: columns }, (_, col) => (
            <g key={col} transform={`translate(${24 + (col + 0.5) * step} 0)`}>
              {col > 0 && (
                <path
                  d={`M${-step + width / 2 + 4} 0H${-width / 2 - 4}`}
                  stroke="currentColor"
                  strokeWidth="2"
                />
              )}
              <Driver
                coil={coil}
                width={width}
                index={row * columns + col + 1}
              />
            </g>
          ))}
        </g>
      ))}
    </svg>
  )
}

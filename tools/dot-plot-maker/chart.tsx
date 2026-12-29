import type { RefObject } from "react"
import type { plot } from "./core/plot"
export function Chart({
  svg,
  plot: result,
  summary,
  title,
  counts,
  axis,
  mark,
  format,
}: {
  svg: RefObject<SVGSVGElement | null>
  plot: Exclude<ReturnType<typeof plot>, string>
  summary: string
  title: string
  counts: boolean
  axis: string
  mark: "dots" | "crosses"
  format: (value: number) => string
}) {
  const { rows, width, peak } = result
  const baseline = peak * 26 + (counts ? 52 : 26)
  const height = baseline + (axis ? 84 : 54)
  return (
    <div
      dir="ltr"
      className="max-h-[32rem] overflow-auto rounded-lg border bg-white"
    >
      <div style={{ minWidth: width / 2 }}>
        <svg
          ref={svg}
          className="block h-auto w-full"
          width={width}
          height={height}
          viewBox={"0 0 " + width + " " + height}
          role="img"
          aria-label={title}
          fontFamily="sans-serif"
          fontSize="20"
          fill="#132746"
          textAnchor="middle"
        >
          <desc>{summary}</desc>
          <rect width={width} height={height} fill="white" />
          <path
            stroke="#31486a"
            strokeWidth="2"
            d={"M16 " + baseline + " H" + (width - 16)}
          />
          {rows.map(({ label, count, x }) => (
            <g key={label} transform={"translate(" + x + " " + baseline + ")"}>
              <path d="M0 0v8" stroke="#31486a" strokeWidth="2" />
              <text y="32">{label}</text>
              {counts && count > 0 && (
                <text y={-count * 26 - 10} fontWeight="bold" fill="#1852ab">
                  {format(count)}
                </text>
              )}
              {Array.from({ length: count }, (_, i) => {
                const y = -19 - i * 26
                return mark === "dots" ? (
                  <circle key={i} cy={y} r="10" fill="#2563ce" />
                ) : (
                  <path
                    key={i}
                    d={"M-8 " + (y - 8) + "l16 16m0 -16l-16 16"}
                    stroke="#2563ce"
                    strokeLinecap="round"
                    strokeWidth="4"
                  />
                )
              })}
            </g>
          ))}
          {axis && (
            <text
              x={width / 2}
              y={baseline + 64}
              fontWeight="bold"
              style={{ unicodeBidi: "plaintext" }}
              fontSize={Math.min(20, (width - 40) / axis.length)}
            >
              {axis}
            </text>
          )}
        </svg>
      </div>
    </div>
  )
}

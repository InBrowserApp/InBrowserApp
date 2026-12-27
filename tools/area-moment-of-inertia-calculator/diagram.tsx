import type { Dimensions, Shape } from "./core/section"

export function Diagram({
  shape,
  d,
  b,
  h,
}: {
  shape: Shape
  d: Dimensions
  b: number
  h: number
}) {
  const scale = Math.min(210 / b, 128 / h)
  const x = (b * scale) / 2
  const y = (h * scale) / 2
  const round = shape === "circle" || shape === "pipe"
  const t = d.wall * scale
  const w = (d.web * scale) / 2
  const g = y - d.flange * scale
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      viewBox="-160 -100 320 200"
      className="mx-auto w-full max-w-80 text-sm"
    >
      <g className="fill-primary/20 stroke-primary" strokeWidth="1.5">
        {round ? (
          <>
            <circle r={x} />
            {shape === "pipe" && (
              <circle r={Math.max(0, x - t)} className="fill-background" />
            )}
          </>
        ) : shape === "beam" ? (
          <path
            d={`M${-x} ${-y}H${x}V${-g}H${w}V${g}H${x}V${y}H${-x}V${g}H${-w}V${-g}H${-x}Z`}
          />
        ) : (
          <>
            <rect x={-x} y={-y} width={2 * x} height={2 * y} />
            {shape === "box" && (
              <rect
                x={t - x}
                y={t - y}
                width={Math.max(0, 2 * (x - t))}
                height={Math.max(0, 2 * (y - t))}
                className="fill-background"
              />
            )}
          </>
        )}
      </g>
      <path
        d="M-130 0H130 M0 -80V76"
        stroke="currentColor"
        strokeDasharray="5 3"
      />
      <g fill="currentColor" textAnchor="middle">
        <text x="140" y="4">
          x
        </text>
        <text y="-86">y</text>
        <circle r="2" />
        <text y="95">{round ? "D" : "b"}</text>
        {!round && (
          <text x="-151" y="4">
            h
          </text>
        )}
      </g>
      <path stroke="currentColor" d={`M${-x} 76v10m0 -5H${x}m0 -5v10`} />
      {!round && (
        <path stroke="currentColor" d={`M-142 ${-y}h10m-5 0V${y}m-5 0h10`} />
      )}
    </svg>
  )
}

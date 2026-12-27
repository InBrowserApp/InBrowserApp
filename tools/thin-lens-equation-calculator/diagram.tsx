import type { calculate } from "./core/lens"
import type { Messages } from "./client"

type Lens = NonNullable<ReturnType<typeof calculate>["result"]>
export default function Diagram({ lens, m }: { lens: Lens; m: Messages }) {
  const f = lens.f.toNumber(),
    u = lens.u.toNumber(),
    v = lens.v.toNumber()
  // Scale both axes independently. The two ray slopes still meet at (v, -v/u).
  const left = Math.max(u, -v, Math.abs(f)),
    right = Math.max(v, Math.abs(f))
  const scale = 368 / (left + right)
  const x = 26 + left * scale
  const a = u * scale,
    b = v * scale,
    t = f * scale
  const h = 78 / Math.max(1, Math.abs(v / u))
  const edge = 418 - x
  const imageY = (h * v) / u
  // Suppress the sketch when positions or arrows would be indistinguishable.
  if (
    Math.min(
      a,
      Math.abs(a + b),
      Math.abs(b),
      Math.abs(t),
      h,
      Math.abs(imageY)
    ) < 10
  )
    return null
  function arrow(at: number, y: number, color: string) {
    return (
      <g
        transform={`translate(${at} 0) scale(1 ${Math.sign(y)})`}
        className={color}
      >
        <path d={`M0 0V${Math.abs(y)}`} stroke="currentColor" strokeWidth="3" />
        <path
          d="M-5 -9L0 0L5 -9Z"
          transform={`translate(0 ${Math.abs(y)})`}
          fill="currentColor"
        />
      </g>
    )
  }
  return (
    <figure className="grid min-w-0 gap-2">
      <svg
        viewBox="0 0 420 216"
        className="w-full rounded-lg border bg-muted/30"
        aria-hidden="true"
      >
        <g transform={`translate(${x} 108)`}>
          <path d={`M${-x} 0H${420 - x}`} stroke="currentColor" opacity=".5" />
          <path d="M0 -94V94" stroke="currentColor" strokeWidth="2" />
          <path
            d={
              f > 0
                ? "M-7 -85L0 -94L7 -85 M-7 85L0 94L7 85"
                : "M-7 -94L0 -85L7 -94 M-7 94L0 85L7 94"
            }
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          {[-t, t].map((p) => (
            <g key={p} fill="currentColor">
              <circle cx={p} r="3" />
              <text
                x={p}
                y={p > 0 && v > 0 ? -9 : 19}
                textAnchor="middle"
                fontSize="14"
              >
                F
              </text>
            </g>
          ))}
          <g
            fill="none"
            strokeWidth="1.6"
            className="stroke-sky-700 dark:stroke-sky-400"
          >
            <path
              d={`M${-a} ${-h}H0L${edge} ${h * (edge / t - 1)} M${-a} ${-h}L${edge} ${(edge * h) / a}`}
            />
            {v < 0 && (
              <path strokeDasharray="5 4" d={`M0 ${-h}L${b} ${imageY}L0 0`} />
            )}
          </g>
          {arrow(-a, -h, "text-emerald-700 dark:text-emerald-400")}
          {arrow(b, imageY, "text-orange-700 dark:text-orange-400")}
        </g>
      </svg>
      <div className="flex flex-wrap justify-center gap-x-5 text-sm font-medium">
        <span className="text-emerald-700 dark:text-emerald-400">
          ↑ {m.object}
        </span>
        <span className="text-orange-700 dark:text-orange-400">
          {v > 0 ? "↓" : "↑"} {m.image}
        </span>
      </div>
      <figcaption className="text-sm text-muted-foreground">
        {m.diagram}
      </figcaption>
    </figure>
  )
}

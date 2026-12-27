import { Decimal } from "decimal.js"
import type { Result } from "./core/beam"

export function Diagram({ result }: { result: Result }) {
  const peak = Decimal.max(0, ...result.loads.values())
  return (
    <svg
      aria-hidden="true"
      direction="ltr"
      viewBox="0 0 320 126"
      className="w-full rounded-lg bg-muted/50"
    >
      {result.distributed && (
        <g
          className="stroke-sky-700 dark:stroke-sky-400"
          strokeWidth="1.5"
          fill="none"
        >
          <path d="M28 35H292" />
          {Array.from({ length: 13 }, (_, i) => (
            <path
              key={i}
              transform={"translate(" + (28 + 22 * i) + " 35)"}
              d="M0 0v22m-4 -5 4 5 4 -5"
            />
          ))}
        </g>
      )}
      <g className="fill-amber-700 dark:fill-amber-400">
        {Array.from(result.loads, ([ratio, force]) => {
          const height = 20 + 32 * force.div(peak).toNumber()
          return (
            <path
              key={ratio}
              transform={"translate(" + (28 + 264 * ratio) + " 60)"}
              d={"M-2 -" + height + "H2V-13H7L0 0L-7 -13H-2Z"}
            />
          )
        })}
      </g>
      <g className="fill-foreground">
        <rect x="22" y="62" width="276" height="6" rx="2" />
        <path d="M28 68l-8 11h16zM292 68l-8 11h16z" />
        <circle cx="287" cy="82" r="2" />
        <circle cx="297" cy="82" r="2" />
        <text x="6" y="77">
          A
        </text>
        <text x="302" y="77">
          B
        </text>
      </g>
      <g className="fill-emerald-700 dark:fill-emerald-400">
        {!result.left.isZero() && (
          <path d="M26 118V96H21L28 84L35 96H30V118Z" />
        )}
        {!result.right.isZero() && (
          <path d="M290 118V100H285L292 88L299 100H294V118Z" />
        )}
      </g>
      <path
        d="M44 101H144M176 101H276M50 97l-6 4 6 4M270 97l6 4-6 4"
        fill="none"
        className="stroke-muted-foreground"
      />
      <text x="160" y="106" textAnchor="middle" className="fill-foreground">
        L
      </text>
    </svg>
  )
}

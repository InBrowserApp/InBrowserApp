export function Diagram({
  rise,
  run,
  treads,
  label,
}: {
  rise: number
  run: number
  treads: number
  label: string
}) {
  const scale = Math.min(300 / run, 132 / rise)
  const w = run * scale
  const h = rise * scale
  const step = h / (treads + 1)
  const path =
    "M0 " + h + " v-" + step + (" h" + w / treads + " v-" + step).repeat(treads)
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 340 160"
      className="max-h-44 w-full rounded-lg bg-muted/50 text-primary"
    >
      <g transform={`translate(${(340 - w) / 2} ${(160 - h) / 2})`}>
        <path d={path + " V" + h + " Z"} fill="currentColor" opacity=".1" />
        <path
          d={"M-12 " + h + " H0 " + path + " h12"}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d={`M0 ${h - step} L${w} 0`}
          stroke="currentColor"
          strokeDasharray="4 3"
          opacity=".55"
        />
      </g>
    </svg>
  )
}

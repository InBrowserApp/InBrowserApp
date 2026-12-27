type Props = {
  rise: number
  run: number
  labels: { rise: string; run: string; length: string }
  title: string
}

export function Diagram({ rise, run, labels, title }: Props) {
  const scale = Math.min(202 / run, 94 / rise)
  const w = run * scale
  const h = rise * scale
  const x = (240 - w) / 2
  const y = (154 + h) / 2
  return (
    <svg
      viewBox="0 0 350 154"
      role="img"
      aria-label={title}
      style={{ direction: "ltr" }}
      className="max-h-48 w-full rounded-lg bg-muted/50 text-foreground"
    >
      <g transform={`translate(${x} ${y})`}>
        <path d={`M0 0 L${w} ${-h} V0Z`} fill="currentColor" opacity=".08" />
        <path
          d={`M0 0 H${w} V${-h}`}
          stroke="currentColor"
          opacity=".6"
          strokeDasharray="4 3"
          fill="none"
        />
        <path
          d={`M-12 0 H0 L${w} ${-h} h12`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <g
          fill="currentColor"
          fontSize="13"
          textAnchor="middle"
          style={{ unicodeBidi: "isolate" }}
        >
          <text x={w / 2} y={-h - 10} fontWeight="600">
            {labels.length}
          </text>
          <text x={w / 2} y={20}>
            {labels.run}
          </text>
          <text x={w + 17} y={4 - h / 2} textAnchor="start">
            {labels.rise}
          </text>
        </g>
      </g>
    </svg>
  )
}

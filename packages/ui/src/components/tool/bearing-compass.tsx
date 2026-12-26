export function BearingCompass({ angle }: { angle: number }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="-94 -78 188 156"
      direction="ltr"
      className="h-36 w-full"
    >
      <circle r="52" className="fill-muted/50 stroke-border" />
      {Array.from({ length: 24 }, (_, i) => (
        <path
          key={i}
          transform={`rotate(${i * 15})`}
          d={i % 3 === 0 ? "M0 -52v9" : "M0 -52v4"}
          className="stroke-muted-foreground"
        />
      ))}
      <g className="fill-muted-foreground text-xs" textAnchor="middle">
        <text y="-60">0°</text>
        <text x="72" y="4">
          90°
        </text>
        <text y="70">180°</text>
        <text x="-72" y="4">
          270°
        </text>
      </g>
      <g transform={`rotate(${angle})`}>
        <path
          d="M0 -44L10 0L0 -4L-10 0Z"
          className="fill-sky-700 dark:fill-sky-400"
        />
        <path d="M0 44L10 0L0 -4L-10 0Z" className="fill-muted-foreground/50" />
      </g>
      <circle r="4" className="fill-background stroke-foreground" />
    </svg>
  )
}

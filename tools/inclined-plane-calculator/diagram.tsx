function Arrow({
  rotation,
  label,
  color,
}: {
  rotation: number
  label: string
  color: string
}) {
  return (
    <g transform={`rotate(${rotation})`} className={color}>
      <path d="M0 0H62" stroke="currentColor" strokeWidth="3" />
      <path d="M73 0L60 -6V6Z" fill="currentColor" />
      <text
        transform={`translate(88 0) rotate(${-rotation})`}
        fontSize="15"
        fontWeight="600"
        fill="currentColor"
        textAnchor="middle"
        dy="0.34em"
      >
        {label}
      </text>
    </g>
  )
}

export function Diagram({
  angle,
  friction,
  normal,
}: {
  angle: number
  friction: boolean
  normal: boolean
}) {
  return (
    <svg
      viewBox="-160 -108 320 216"
      aria-hidden="true"
      direction="ltr"
      className="max-h-56 w-full rounded-lg bg-muted/45"
    >
      <g transform={`rotate(${-angle})`}>
        <path d="M-200 20H200V34H-200Z" className="fill-muted-foreground/15" />
        <path
          d="M-200 20H200"
          strokeWidth="2"
          className="stroke-muted-foreground"
        />
        <rect
          x="-26"
          y="-20"
          width="52"
          height="40"
          rx="4"
          strokeWidth="2"
          className="fill-background stroke-foreground"
        />
      </g>
      <Arrow
        rotation={90}
        label="W"
        color="text-amber-700 dark:text-amber-400"
      />
      {normal && (
        <Arrow
          rotation={-90 - angle}
          label="N"
          color="text-sky-700 dark:text-sky-400"
        />
      )}
      {friction && (
        <Arrow
          rotation={-angle}
          label="f"
          color="text-emerald-700 dark:text-emerald-400"
        />
      )}
      <circle r="4" className="fill-foreground" />
    </svg>
  )
}

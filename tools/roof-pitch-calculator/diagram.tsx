export function Diagram({
  slope,
  rise,
  run,
}: {
  slope: number
  rise: string
  run: string
}) {
  const w = Math.min(240, 120 / slope)
  const h = w * slope
  const x = (360 - w) / 2,
    y = 95 + h / 2
  const angle = Math.atan(slope)
  const arc = Math.min(46, w * 0.5)
  return (
    <svg
      viewBox="0 0 400 196"
      aria-hidden="true"
      direction="ltr"
      className="mx-auto w-full max-w-md text-teal-700 dark:text-teal-400"
    >
      <g transform={`translate(${x} ${y})`}>
        <path
          d={`M0 0H${w}V${-h}Z`}
          fill="currentColor"
          fillOpacity=".1"
          stroke="currentColor"
          strokeDasharray="4 3"
        />
        {Math.min(w, h) > 20 && (
          <path d={`M${w - 12} 0v-12h12`} fill="none" stroke="currentColor" />
        )}
        {h > 8 && (
          <path
            d={`M0 0H${arc}A${arc} ${arc} 0 0 0 ${arc * Math.cos(angle)} ${-arc * Math.sin(angle)}Z`}
            fill="currentColor"
            fillOpacity=".25"
            stroke="currentColor"
          />
        )}
        <path
          d={`M0 0L${w} ${-h}`}
          stroke="currentColor"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d={`M0 9v7m0 -3.5H${w}m0 -3.5v7`}
          stroke="currentColor"
          fill="none"
        />
        <g className="fill-foreground text-lg font-medium">
          <text x={w / 2} y={34} textAnchor="middle">
            {run}
          </text>
          {rise.length <= 8 && (
            <text x={w + 10} y={-h / 2 + 5}>
              {rise}
            </text>
          )}
        </g>
      </g>
    </svg>
  )
}

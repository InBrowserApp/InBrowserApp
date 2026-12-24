type Wheel = { diameter: number; rim: number }
export function Wheels({ wheels }: { wheels: Wheel[] }) {
  const scale = 76 / Math.max(...wheels.map((w) => w.diameter))
  return (
    <svg
      viewBox="0 0 400 168"
      className="mx-auto w-full max-w-md rtl:-scale-x-100"
      aria-hidden="true"
    >
      <path d="M5 159H395" stroke="currentColor" opacity=".35" />
      {wheels.map((wheel, i) => {
        const radius = wheel.diameter * scale
        const rim = wheel.rim * scale
        return (
          <g
            key={i}
            transform={`translate(${100 + 200 * i} ${159 - radius})`}
            className={
              i
                ? "text-teal-700 dark:text-teal-400"
                : "text-slate-600 dark:text-slate-300"
            }
          >
            <circle
              r={radius}
              fill="currentColor"
              fillOpacity=".17"
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              r={radius * 0.967}
              fill="none"
              stroke="currentColor"
              opacity=".65"
              strokeDasharray="2 3"
              strokeWidth="2"
            />
            <g transform={`scale(${rim / 50})`}>
              <circle
                r="50"
                className="fill-card"
                stroke="currentColor"
                strokeWidth="2"
              />
              <circle r="45" fill="currentColor" opacity=".12" />
              {Array.from({ length: 5 }, (_, j) => (
                <g key={j} transform={`rotate(${j * 72})`}>
                  <path
                    d="M-9 -7L-5 -45H5L9 -7Z"
                    fill="currentColor"
                    opacity=".57"
                  />
                  <circle cy="-9" r="1.8" className="fill-card" />
                </g>
              ))}
              <circle r="5" fill="currentColor" />
            </g>
          </g>
        )
      })}
    </svg>
  )
}

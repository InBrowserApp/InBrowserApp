export function Fingerboard({ rows }: { rows: { fraction: number }[] }) {
  const last = rows[rows.length - 1]!.fraction
  const x = (i: number) => 10 + (420 * (rows[i]?.fraction ?? 0)) / last
  return (
    <svg aria-hidden="true" viewBox="0 0 440 92" className="w-full">
      <rect x="4" y="2" width="432" height="88" rx="5" fill="#513528" />
      <rect x="4" y="2" width="6" height="88" rx="2" fill="#efe1bd" />
      {rows.map((_, i) => {
        const fret = (i + 1) % 12
        const left = x(i - 1)
        const right = x(i)
        const center = (right + left) / 2
        const radius = Math.min(5, (right - left) / 4)
        return (
          <g key={i}>
            <path
              d={`M${right} 2V90`}
              stroke="#e5d4ba"
              strokeWidth={rows.length > 32 ? 1 : 2}
            />
            {fret === 0 ? (
              <>
                <circle cx={center} cy="30" r={radius} fill="#fff6df" />
                <circle cx={center} cy="62" r={radius} fill="#fff6df" />
              </>
            ) : (
              [3, 5, 7, 9].includes(fret) && (
                <circle cx={center} cy="46" r={radius} fill="#fff6df" />
              )
            )}
          </g>
        )
      })}
      {[9, 24, 39, 53, 68, 83].map((y) => (
        <path key={y} d={`M4 ${y}H436`} stroke="#ebd8c4" strokeOpacity=".5" />
      ))}
    </svg>
  )
}

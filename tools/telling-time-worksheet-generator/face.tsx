import { clock } from "./core/clocks"

function ticks(major: boolean) {
  return Array.from({ length: 60 }, (_, i) => {
    if ((i % 5 === 0) !== major) return ""
    const angle = (i * Math.PI) / 30
    const point = (radius: number) =>
      [
        (radius * Math.sin(angle)).toFixed(2),
        (-radius * Math.cos(angle)).toFixed(2),
      ].join(" ")
    return "M" + point(46) + "L" + point(major ? 42 : 44)
  }).join("")
}
const dial = (
  <>
    <circle r="48" stroke="currentColor" strokeWidth="1.6" fill="none" />
    <path d={ticks(false)} stroke="currentColor" strokeWidth="0.65" />
    <path d={ticks(true)} stroke="currentColor" strokeWidth="1.5" />
    {Array.from({ length: 12 }, (_, i) => (
      <text
        key={i}
        x={35 * Math.sin((i * Math.PI) / 6)}
        y={3 - 35 * Math.cos((i * Math.PI) / 6)}
        fontSize="9.5"
        fontWeight="600"
        textAnchor="middle"
      >
        {i || 12}
      </text>
    ))}
  </>
)
export function Face({
  time,
  hands,
  label,
}: {
  time: ReturnType<typeof clock>
  hands: boolean
  label: string
}) {
  return (
    <svg
      viewBox="-50 -50 100 100"
      direction="ltr"
      fill="currentColor"
      role={hands ? "img" : undefined}
      aria-label={hands ? label.replace("{time}", time.text) : undefined}
      aria-hidden={!hands}
    >
      {dial}
      {hands && (
        <g stroke="currentColor" strokeLinecap="round">
          <path
            d="M0 0V-18"
            strokeWidth="4.3"
            transform={"rotate(" + time.hourAngle + ")"}
          />
          <path
            d="M0 0V-28 M0 -42V-46"
            strokeWidth="2"
            transform={"rotate(" + time.minuteAngle + ")"}
          />
        </g>
      )}
      <circle r="2.5" />
    </svg>
  )
}

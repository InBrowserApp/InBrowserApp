import { degrees, type Style } from "./skirt"

const boxes = {
  quarter: "-78 -8 156 116",
  half: "-108 -8 216 116",
  threeQuarter: "-108 -78 216 186",
  full: "-108 -108 216 216",
}

export function Pattern({
  style,
  result,
}: {
  style: Style
  result: { inner: number; outer: number; radius: number; finished: number }
}) {
  const angle = (degrees[style] * Math.PI) / 360
  const x = Math.sin(angle),
    y = Math.cos(angle)
  const scale = (value: number) => (value * 100) / result.outer
  const inner = scale(result.inner)
  // Two halves also draw a complete circle when the endpoints coincide.
  function arc(r: number, reverse = false) {
    const command = `A ${r} ${r} 0 0 ${reverse ? 0 : 1}`
    return `${command} 0 ${r} ${command} ${(reverse ? 1 : -1) * x * r} ${y * r}`
  }
  const point = (r: number) => `${x * r} ${y * r}`
  return (
    <svg
      aria-hidden="true"
      viewBox={boxes[style]}
      className="h-44 w-full text-teal-700 dark:text-teal-400"
    >
      <path
        d={`M ${point(100)} ${arc(100)} L ${-x * inner} ${y * inner} ${arc(inner, true)} Z`}
        fill="currentColor"
        fillOpacity=".14"
      />
      <g fill="none" stroke="currentColor" strokeWidth="1.5">
        <path
          d={`M ${point(100)} ${arc(100)} M ${point(inner)} ${arc(inner)}`}
        />
        {style !== "full" && (
          <path
            d={`M ${point(inner)} L ${point(100)} M ${-x * inner} ${y * inner} L ${-x * 100} ${y * 100}`}
          />
        )}
        {[result.radius, result.finished].map((r, i) => (
          <path
            key={i}
            d={`M ${point(scale(r))} ${arc(scale(r))}`}
            className="text-foreground"
            strokeDasharray="3 2"
            strokeWidth="1"
          />
        ))}
      </g>
      <circle r="2.5" className="fill-foreground" />
    </svg>
  )
}

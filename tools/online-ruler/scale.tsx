import { memo } from "react"

export const cardMM = 53.98
export const inchMM = 25.4
export const initialScale = 96 / inchMM

// Keep SVG units equal to CSS pixels. A viewBox would rescale the markings on resize.
export const Scale = memo(function Scale({
  width,
  scale,
}: {
  width: number
  scale: number
}) {
  function ticks(count: number, step: number, top: boolean) {
    const division = (step * scale) / count
    const labels = []
    let path = ""
    for (let i = 0; i * division <= width; i++) {
      const x = i * division
      const whole = i % count === 0
      const size = whole
        ? 26
        : i % (count / 2) === 0
          ? 18
          : !top && i % 4 === 0
            ? 13
            : 8
      path += "M" + x + " " + (top ? 0 : 136) + "v" + (top ? size : -size)
      if (whole)
        labels.push(
          <text key={i} x={x} y={top ? 42 : 104} textAnchor="middle">
            {i / count}
          </text>
        )
    }
    return (
      <g>
        <path d={path} className="stroke-current" />
        {labels}
      </g>
    )
  }
  return (
    <svg
      aria-hidden="true"
      width="100%"
      height="136"
      className="overflow-visible fill-current text-xs tabular-nums"
    >
      {ticks(10, 10, true)}
      {ticks(16, inchMM, false)}
      <text x="-11" y="42" textAnchor="end">
        cm
      </text>
      <text x="-11" y="104" textAnchor="end">
        in
      </text>
    </svg>
  )
})

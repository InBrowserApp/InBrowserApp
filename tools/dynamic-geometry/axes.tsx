import { height, width, viewBounds, type View, type Viewport } from "./viewport"

export function CartesianAxes({
  view,
  box,
  interval,
  language,
  pixelScale,
}: {
  view: View
  box: Viewport
  interval: number
  language: string
  pixelScale: number
}) {
  const bounds = viewBounds(view, box)
  const vertical = width / 2 - view.x * view.scale
  const horizontal = height / 2 - view.y * view.scale
  const fontSize = Math.max(12, 11 / pixelScale)
  const format = new Intl.NumberFormat(language, { maximumFractionDigits: 2 })
  const step =
    interval * Math.max(1, Math.ceil(42 / (interval * view.scale * pixelScale)))
  function ticks(min: number, max: number) {
    const first = Math.ceil(min / step)
    const count = Math.floor(max / step) - first + 1
    return Array.from(
      { length: count },
      (_, index) => (index + first) * step
    ).filter(Boolean)
  }
  return (
    <g
      pointerEvents="none"
      fontSize={fontSize}
      fill="#475569"
      fontFamily="sans-serif"
    >
      {vertical >= box.x && vertical <= box.x + box.width && (
        <g>
          <line
            x1={vertical}
            x2={vertical}
            y1={box.y}
            y2={box.y + box.height}
            stroke="#64748b"
          />
          {ticks(bounds.top, bounds.bottom).map((y) => (
            <text key={y} x={vertical + 4} y={horizontal + y * view.scale - 3}>
              {format.format(-y)}
            </text>
          ))}
        </g>
      )}
      {horizontal >= box.y && horizontal <= box.y + box.height && (
        <g>
          <line
            x1={box.x}
            x2={box.x + box.width}
            y1={horizontal}
            y2={horizontal}
            stroke="#64748b"
          />
          {ticks(bounds.left, bounds.right).map((x) => (
            <text
              key={x}
              x={vertical + x * view.scale}
              y={horizontal + fontSize + 1}
              textAnchor="middle"
            >
              {format.format(x)}
            </text>
          ))}
        </g>
      )}
    </g>
  )
}

import type { Drawing } from "@workspace/svg-drawing/outlines"

export function OutlinePreview({
  drawing,
  label,
}: {
  drawing: Drawing
  label: string
}) {
  const { minX, minY, maxX, maxY } = drawing.bounds
  const width = maxX - minX
  const height = maxY - minY
  const margin = Math.max(width, height) * 0.06
  const data = drawing.outlines
    .map(({ vertices, closed }) => {
      const points = vertices.map(([x, y]) => `${x} ${-y}`).join(" ")
      return `M ${points}${closed ? " Z" : ""}`
    })
    .join(" ")

  return (
    <div className="grid min-w-0 place-items-center rounded-lg border bg-muted/40 p-4">
      <svg
        role="img"
        aria-label={label}
        viewBox={`${minX - margin} ${-maxY - margin} ${width + 2 * margin} ${height + 2 * margin}`}
        className="h-60 w-full max-w-lg sm:h-72"
      >
        <path
          d={data}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </div>
  )
}

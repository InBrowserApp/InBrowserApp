import { memo } from "react"
import type { Vertex } from "@workspace/svg-drawing/viewport"
import type { inspectDrawing } from "./inspect"

export const CuttingPreview = memo(function CuttingPreview({
  report,
  label,
}: {
  report: ReturnType<typeof inspectDrawing>
  label: string
}) {
  const { bounds, width, height } = report
  const span = Math.max(width, height) || 1
  const margin = span * 0.08
  const viewBox = [
    bounds.minX - margin,
    -bounds.maxY - margin,
    width + 2 * margin,
    height + 2 * margin,
  ]
  const pathData = (paths: readonly (readonly Vertex[])[]) =>
    paths
      .map((path) => "M" + path.map(([x, y]) => `${x} ${-y}`).join(" "))
      .join(" ")

  return (
    <div className="grid place-items-center rounded-lg bg-[#101821] bg-[radial-gradient(#344251_1px,transparent_1px)] bg-size-[16px_16px]">
      <svg
        role="img"
        aria-label={label}
        viewBox={viewBox.join(" ")}
        className="h-64 w-full sm:h-80"
      >
        <path
          d={pathData(report.paths)}
          stroke="#e1e7f0"
          strokeWidth="1.5"
          fill="none"
          vectorEffect="non-scaling-stroke"
        />
        {report.duplicates.length > 0 && (
          <path
            d={pathData(report.duplicates)}
            stroke="#fb7185"
            strokeWidth="4"
            strokeDasharray="7 3"
            fill="none"
            vectorEffect="non-scaling-stroke"
          />
        )}
        {report.openEnds.map(([x, y], index) => (
          <circle
            key={index}
            cx={x}
            cy={-y}
            r={span * 0.012}
            fill="#fbbf24"
            stroke="#101821"
            strokeWidth="1.5"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
    </div>
  )
})

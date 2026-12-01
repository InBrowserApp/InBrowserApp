import { MeasurementViewport } from "@workspace/ui/components/tool/measurement-viewport"
import { snapPoint } from "./core/measure"
import type { Mode, Point } from "@workspace/ui/lib/planar-measurement"
import type English from "./messages/en.json"
import type { CadDrawing } from "./worker"

export function DrawingView({
  drawing,
  messages,
  mode,
  points,
  snap,
  onPoint,
}: {
  drawing: CadDrawing
  messages: typeof English
  mode: Mode
  points: Point[]
  snap: boolean
  onPoint: (point: Point) => void
}) {
  return (
    <MeasurementViewport
      viewBox={drawing.viewBox}
      labels={messages}
      artwork={
        <g data-cad-geometry aria-hidden="true">
          {drawing.artwork.map(({ type, path, color }) => (
            <path
              key={`${type}:${color}`}
              d={path}
              fill={type === "TRIANGLE" ? color : "none"}
              stroke={type === "TRIANGLE" ? undefined : color}
              strokeWidth={type === "POINT" ? 3 : 1}
              strokeLinecap={type === "POINT" ? "round" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </g>
      }
      closed={mode === "area" && points.length >= 3}
      points={points}
      onPoint={(point, scale) =>
        onPoint(snap ? snapPoint(point, drawing.vertices, 12 / scale) : point)
      }
    />
  )
}

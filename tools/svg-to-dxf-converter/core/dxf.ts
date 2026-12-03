import { DxfWriter, LWPolylineFlags, Units, point2d } from "@tarikjabiri/dxf"
import { unitScale } from "@workspace/svg-drawing/viewport"
import type { Drawing } from "@workspace/svg-drawing/outlines"
import type { DrawingUnit } from "@workspace/svg-drawing/viewport"

export function encodeDxf(drawing: Drawing, unit: DrawingUnit) {
  const writer = new DxfWriter()
  const factor = unitScale(unit)
  writer.setUnits(unit === "in" ? Units.Inches : Units.Millimeters)

  for (const { vertices, closed } of drawing.outlines) {
    writer.addLWPolyline(
      vertices.map(([x, y]) => ({ point: point2d(x * factor, y * factor) })),
      { flags: closed ? LWPolylineFlags.Closed : LWPolylineFlags.None }
    )
  }

  return writer.stringify()
}

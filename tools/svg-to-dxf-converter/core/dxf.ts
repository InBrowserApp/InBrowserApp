import { DxfWriter, LWPolylineFlags, Units, point2d } from "@tarikjabiri/dxf"
import { unitScale } from "./viewport"
import type { Drawing } from "./outlines"
import type { DrawingUnit } from "./viewport"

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

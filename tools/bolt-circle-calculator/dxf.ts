import { DxfWriter, Units, point3d } from "@tarikjabiri/dxf"
import { fixed, type Layout, type Unit } from "./core/layout"

export function drawing(layout: Layout, unit: Unit) {
  const writer = new DxfWriter()
  writer.setUnits(unit === "mm" ? Units.Millimeters : Units.Inches)
  for (const p of layout.positions) {
    writer.addCircle(
      point3d(Number(fixed(p.x)), Number(fixed(p.y)), 0),
      layout.hole / 2
    )
  }
  return writer.stringify()
}

import { DxfWriter, LWPolylineFlags, Units, point2d } from "@tarikjabiri/dxf"
import type { CuttingLayout } from "./geometry"

export function encodeDxf(layout: CuttingLayout) {
  const writer = new DxfWriter()
  writer.setUnits(Units.Millimeters)
  for (const { outline } of layout.panels) {
    writer.addLWPolyline(
      outline.map(([x, y]) => ({ point: point2d(x, layout.height - y) })),
      { flags: LWPolylineFlags.Closed }
    )
  }
  return writer.stringify()
}

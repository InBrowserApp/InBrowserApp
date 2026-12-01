import { Points, PointsMaterial } from "three"
import type { BufferGeometry } from "three"

export const defaultPointSize = 3

export function createPointCloud(geometry: BufferGeometry) {
  const vertexColors = geometry.hasAttribute("color")
  return new Points(
    geometry,
    new PointsMaterial({
      color: vertexColors ? 0xffffff : 0x659ce8,
      vertexColors,
      size: defaultPointSize,
      sizeAttenuation: false,
    })
  )
}

import { exportStl } from "@workspace/model-mesh/stl-export"
import { IcosahedronGeometry, Mesh } from "three"

export function example() {
  const geometry = new IcosahedronGeometry(20, 13)
  const vertices = geometry.getAttribute("position")
  for (let i = 0; i < vertices.count; i++) {
    const x = vertices.getX(i)
    const y = vertices.getY(i)
    const z = vertices.getZ(i)
    const angle = Math.atan2(y, x)
    const ribs = Math.cos(12 * angle + 0.13 * z) * (1 - (z / 20) ** 2)
    const swell = 1 + 0.13 * ribs
    vertices.setXYZ(i, x * swell, y * swell, z * 0.79 + 16)
  }
  const model = new Mesh(geometry)
  return new File([exportStl(model)], "ribbed-shell.stl")
}

import { BufferAttribute, BufferGeometry, Mesh, Points } from "three"
import { OBJExporter } from "three/addons/exporters/OBJExporter.js"
import { parsePly } from "./ply-data"
import { exportStl } from "./stl-export"

export type PlyOutput = "stl" | "obj"
export type PlyConversion =
  | { kind: "pointCloud" | "stlRange" }
  | { kind: "ready"; format: PlyOutput; blob: Blob }

export function convertPly(
  buffer: ArrayBuffer,
  format: PlyOutput
): PlyConversion {
  const { positions, normals, indices } = parsePly(buffer, "source")
  if (format === "stl") {
    if (!indices) return { kind: "pointCloud" }
    const fitsStl = (value: number) => Number.isFinite(Math.fround(value))
    const fits = indices.every((index) => {
      const offset = index * 3
      return (
        fitsStl(positions[offset]!) &&
        fitsStl(positions[offset + 1]!) &&
        fitsStl(positions[offset + 2]!)
      )
    })
    if (!fits) return { kind: "stlRange" }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  if (indices) geometry.setIndex(new BufferAttribute(indices, 1))
  if (normals) geometry.setAttribute("normal", new BufferAttribute(normals, 3))

  const model = indices ? new Mesh(geometry) : new Points(geometry)
  model.name = "PLY geometry"
  const blob =
    format === "stl"
      ? exportStl(model)
      : new Blob([new OBJExporter().parse(model)], { type: "model/obj" })
  return { kind: "ready", format, blob }
}

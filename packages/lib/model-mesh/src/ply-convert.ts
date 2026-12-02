import { BufferAttribute, BufferGeometry, Mesh, Points } from "three"
import { OBJExporter } from "three/addons/exporters/OBJExporter.js"
import { parsePly } from "./ply-data"
import { exportStl } from "./stl-export"

export type PlyOutput = "stl" | "obj"
export type PlyConversion =
  | { kind: "pointCloud" }
  | { kind: "ready"; format: PlyOutput; blob: Blob }

export function convertPly(
  buffer: ArrayBuffer,
  format: PlyOutput
): PlyConversion {
  const { origin, positions, normals, indices } = parsePly(buffer)
  if (format === "stl" && !indices) return { kind: "pointCloud" }

  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  if (indices) geometry.setIndex(new BufferAttribute(indices, 1))
  if (normals) geometry.setAttribute("normal", new BufferAttribute(normals, 3))

  const model = indices ? new Mesh(geometry) : new Points(geometry)
  model.name = "PLY geometry"
  // The PLY reader keeps offsets local for display. Restore the source basis on export.
  model.position.fromArray(origin)
  model.updateMatrixWorld(true)
  const blob =
    format === "stl"
      ? exportStl(model)
      : new Blob([new OBJExporter().parse(model)], { type: "model/obj" })
  return { kind: "ready", format, blob }
}

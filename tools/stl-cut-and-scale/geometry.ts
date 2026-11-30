import { readMeshFile } from "@workspace/model-mesh/mesh-file"
import { isBinaryStl } from "@workspace/model-mesh/stl"
import { exportAsciiStl, exportStl } from "@workspace/model-mesh/stl-export"
import { Box3, BufferAttribute, BufferGeometry, Mesh, Vector3 } from "three"
import type { Mesh as ManifoldMesh } from "manifold-3d"

export type Axis = 0 | 1 | 2
export const axes = ["X", "Y", "Z"] as const
export const axisIndexes = [0, 1, 2] as const
export type Triple = [number, number, number]
export type Source = {
  positions: Float32Array<ArrayBuffer>
  min: Triple
  max: Triple
}
export type Part = { blob: Blob; positions: Float32Array<ArrayBuffer> }
export type Options =
  | { action: "cut"; axis: Axis; position: number }
  | { action: "scale"; factor: number }
export type Operation =
  | { kind: "cut"; positive: Part; negative: Part }
  | { kind: "scale"; blob: Blob }
  | { kind: "notSolid" | "noSplit" }

export function midpoint(min: number, max: number) {
  return min + (max - min) / 2
}

export async function openStl(file: File) {
  const buffer = await file.arrayBuffer()
  const object = (await readMeshFile(
    file,
    "stl",
    buffer
  )) as Mesh<BufferGeometry>
  const coordinates = object.geometry.getAttribute("position").array
  const box = new Box3().setFromObject(object, true)
  const min = box.min.toArray()
  const max = box.max.toArray()
  const center = box.getCenter(new Vector3()).toArray()
  return { coordinates, min, max, center, binary: isBinaryStl(buffer) }
}

export function previewSource({
  coordinates,
  min,
  max,
  center,
}: Awaited<ReturnType<typeof openStl>>): Source {
  return {
    positions: Float32Array.from(
      coordinates,
      (coordinate, i) => coordinate - center[i % 3]!
    ),
    min,
    max,
  }
}

function stlBlob(positions: Float64Array<ArrayBuffer>, binary: boolean) {
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  const mesh = new Mesh(geometry)
  return binary ? exportStl(mesh) : exportAsciiStl(mesh)
}

export function scaleStl(
  input: Awaited<ReturnType<typeof openStl>>,
  factor: number
): Operation {
  if (!Number.isFinite(factor) || factor <= 0)
    throw new Error("Invalid STL scale")
  const positions = Float64Array.from(
    input.coordinates,
    (value) => value * factor
  )
  if (positions.some((value) => !Number.isFinite(value)))
    throw new Error("STL coordinates out of range")
  const binary =
    input.binary &&
    positions.every((value) => Number.isFinite(Math.fround(value)))
  return { kind: "scale", blob: stlBlob(positions, binary) }
}

export function exportPart(
  mesh: ManifoldMesh,
  center: Triple,
  span: number,
  binary: boolean
): Part {
  const positions = new Float32Array(mesh.triVerts.length * 3)
  const output = new Float64Array(positions.length)
  for (const [vertex, index] of mesh.triVerts.entries()) {
    for (const axis of axisIndexes) {
      const coordinate =
        mesh.vertProperties[index * mesh.numProp + axis]! * span
      positions[3 * vertex + axis] = coordinate
      output[3 * vertex + axis] = center[axis] + coordinate
    }
  }
  return { positions, blob: stlBlob(output, binary) }
}

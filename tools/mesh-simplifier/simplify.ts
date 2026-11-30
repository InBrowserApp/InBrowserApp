import { parseObjForProcessing } from "@workspace/model-mesh/obj"
import { isBinaryStl, parseStlForProcessing } from "@workspace/model-mesh/stl"
import { exportAsciiStl, exportStl } from "@workspace/model-mesh/stl-export"
import { Box3, BufferAttribute, BufferGeometry, Mesh, Vector3 } from "three"
import { triangleTarget } from "./model"
import { reduceTriangles } from "./topology"
import type { MeshFormat, MeshSource, Simplified } from "./model"

export async function readSource(file: File) {
  const extension = file.name.split(".").at(-1)?.toLowerCase()
  if (extension !== "stl" && extension !== "obj")
    throw new Error("Unexpected mesh format")
  const format: MeshFormat = extension
  const data = format === "stl" ? await file.arrayBuffer() : undefined
  const { geometry } = data
    ? parseStlForProcessing(data)
    : parseObjForProcessing(await file.text())
  const input = geometry.getAttribute("position")
  const indices = geometry.index
  const length = indices?.count ?? input.count
  if (!length || length % 3) throw new Error("Missing mesh triangles")

  const bounds = new Box3()
  const coordinates: number[] = []
  const faces = new Uint32Array(length)
  const known = new Map<string, number>()
  const position = new Vector3()
  for (let i = 0; i < length; i++) {
    position.fromBufferAttribute(input, indices?.getX(i) ?? i)
    const { x, y, z } = position
    if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(z)) {
      throw new Error("Invalid vertex coordinate")
    }
    const key = `${x}/${y}/${z}`
    let index = known.get(key)
    if (index === undefined) {
      index = coordinates.length / 3
      known.set(key, index)
      coordinates.push(x, y, z)
      bounds.expandByPoint(position)
    }
    faces[i] = index
  }
  const dimensions = bounds.getSize(new Vector3())
  const extent = Math.max(dimensions.x, dimensions.y, dimensions.z)
  const scale = 2 ** Math.ceil(Math.log2(extent))
  if (!(scale > 0) || !Number.isFinite(scale))
    throw new Error("Invalid mesh dimensions")
  const center = bounds.min.clone().addScaledVector(dimensions, 0.5).toArray()
  const source: MeshSource = {
    format,
    size: dimensions.divideScalar(scale).toArray(),
    positions: Float32Array.from(
      coordinates,
      (value, i) => (value - center[i % 3]!) / scale
    ),
    indices: faces,
  }
  return {
    source,
    coordinates,
    binary: data !== undefined && isBinaryStl(data),
  }
}

function objBlob(coordinates: number[], indices: Uint32Array) {
  const vertices: string[] = []
  const faces: string[] = []
  const entries = new Map<number, number>()
  function vertex(index: number) {
    let mapped = entries.get(index)
    if (mapped === undefined) {
      const p = 3 * index
      vertices.push(
        `v ${coordinates[p]} ${coordinates[p + 1]} ${coordinates[p + 2]}\n`
      )
      mapped = vertices.length
      entries.set(index, mapped)
    }
    return mapped
  }
  for (let i = 0; i < indices.length; i += 3) {
    faces.push(
      `f ${vertex(indices[i]!)} ${vertex(indices[i + 1]!)} ${vertex(indices[i + 2]!)}\n`
    )
  }
  return new Blob([vertices.join(""), faces.join("")], { type: "model/obj" })
}

export async function simplifyMesh(
  { source, coordinates, binary }: Awaited<ReturnType<typeof readSource>>,
  keep: number
): Promise<Simplified> {
  const target = triangleTarget(source.indices.length / 3, keep) * 3
  if (target >= source.indices.length) return { indices: null }
  const { MeshoptSimplifier: simplify } =
    await import("meshoptimizer/simplifier")
  await simplify.ready
  // The simplifier works in float32. If distinct file coordinates become
  // coincident there, keep the original mesh instead of collapsing a feature.
  if (
    simplify
      .generatePositionRemap(source.positions, 3)
      .some((to, from) => to !== from)
  ) {
    return { indices: null }
  }
  const indices = reduceTriangles(simplify, source, coordinates, target)
  if (!indices.length || indices.length >= source.indices.length)
    return { indices: null }
  if (source.format === "obj")
    return { indices, blob: objBlob(coordinates, indices) }
  const geometry = new BufferGeometry()
  geometry.setAttribute(
    "position",
    new BufferAttribute(new Float64Array(coordinates), 3)
  )
  geometry.setIndex(new BufferAttribute(indices, 1))
  const mesh = new Mesh(geometry)
  return { indices, blob: binary ? exportStl(mesh) : exportAsciiStl(mesh) }
}

import { readMeshFile } from "@workspace/model-mesh/mesh-file"
import { isBinaryStl } from "@workspace/model-mesh/stl"
import { exportAsciiStl, exportStl } from "@workspace/model-mesh/stl-export"
import { Box3, BufferAttribute, BufferGeometry, Mesh, Vector3 } from "three"
import { triangleTarget } from "./model"
import { reduceTriangles } from "./topology"
import type { MeshFormat, MeshSource, Simplified } from "./model"

export async function readSource(file: File) {
  const format: MeshFormat = file.name.toLowerCase().endsWith(".obj")
    ? "obj"
    : "stl"
  const data = format === "stl" ? await file.arrayBuffer() : undefined
  const object = await readMeshFile(file, format, data)
  const bounds = new Box3().setFromObject(object, true)
  const dimensions = bounds.getSize(new Vector3())
  const extent = Math.max(dimensions.x, dimensions.y, dimensions.z)
  if (extent === 0) throw new Error("Empty mesh dimensions")
  const scale = 2 ** Math.ceil(Math.log2(extent))
  const center = bounds.getCenter(new Vector3()).toArray()
  const coordinates: number[] = []
  const faces: number[] = []
  const known = new Map<string, number>()
  const position = new Vector3()
  object.traverse((node) => {
    const mesh = node as Mesh
    if (!mesh.isMesh) return
    const input = mesh.geometry.getAttribute("position")
    const indices = mesh.geometry.index
    for (let i = 0; i < (indices?.count ?? input.count); i++) {
      position
        .fromBufferAttribute(input, indices?.getX(i) ?? i)
        .applyMatrix4(mesh.matrixWorld)
      const { x, y, z } = position
      const key = `${x}/${y}/${z}`
      let index = known.get(key)
      if (index === undefined) {
        index = coordinates.length / 3
        known.set(key, index)
        coordinates.push(x, y, z)
      }
      faces.push(index)
    }
  })
  const source: MeshSource = {
    format,
    size: dimensions.divideScalar(scale).toArray(),
    positions: Float32Array.from(
      coordinates,
      (value, i) => (value - center[i % 3]!) / scale
    ),
    indices: new Uint32Array(faces),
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

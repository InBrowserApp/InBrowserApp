import { restoreMissingComponents, componentRoots } from "./components"
import type { MeshoptSimplifier } from "meshoptimizer/simplifier"
import type { MeshSource } from "./model"

function cleanTriangles(indices: Uint32Array, coordinates: number[]) {
  const clean = new Uint32Array(indices.length)
  let written = 0
  const seen = new Set<string>()
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i]!
    const b = indices[i + 1]!
    const c = indices[i + 2]!
    const x = 3 * a
    const y = 3 * b
    const z = 3 * c
    const ax = coordinates[y]! - coordinates[x]!
    const ay = coordinates[y + 1]! - coordinates[x + 1]!
    const az = coordinates[y + 2]! - coordinates[x + 2]!
    const bx = coordinates[z]! - coordinates[x]!
    const by = coordinates[z + 1]! - coordinates[x + 1]!
    const bz = coordinates[z + 2]! - coordinates[x + 2]!
    if (!(ay * bz - az * by || az * bx - ax * bz || ax * by - ay * bx)) continue
    const first = Math.min(a, b, c)
    const last = Math.max(a, b, c)
    const key = `${first}/${a + b + c - first - last}/${last}`
    if (seen.has(key)) continue
    seen.add(key)
    clean[written++] = a
    clean[written++] = b
    clean[written++] = c
  }
  return clean.subarray(0, written)
}

function irregularEdges(indices: Uint32Array, vertices: number) {
  const edges = new Map<number, number>()
  // Each directed edge occurs at most once for each possible third vertex.
  // Store both directions in one count, with one digit per direction.
  function addEdge(a: number, b: number) {
    const key = Math.min(a, b) * vertices + Math.max(a, b)
    edges.set(key, (edges.get(key) ?? 0) + (a < b ? 1 : vertices))
  }
  for (let i = 0; i < indices.length; i += 3) {
    const a = indices[i]!
    const b = indices[i + 1]!
    const c = indices[i + 2]!
    addEdge(a, b)
    addEdge(b, c)
    addEdge(c, a)
  }
  for (const [key, count] of edges) {
    if (count === vertices + 1) edges.delete(key)
  }
  return edges
}

function changedVertices(
  before: Map<number, number>,
  after: Map<number, number>,
  vertices: number
) {
  const changed = new Set<number>()
  function detect(source: Map<number, number>, result: Map<number, number>) {
    for (const [edge, count] of source) {
      if (result.get(edge) === count) continue
      changed.add(Math.floor(edge / vertices))
      changed.add(edge % vertices)
    }
  }
  detect(before, after)
  detect(after, before)
  return changed
}

export function reduceTriangles(
  simplifier: Pick<typeof MeshoptSimplifier, "simplifyWithAttributes">,
  source: MeshSource,
  coordinates: number[],
  target: number
) {
  const faces = cleanTriangles(source.indices, coordinates)
  if (faces.length <= target) return faces
  const vertices = coordinates.length / 3
  const original = irregularEdges(faces, vertices)
  const components = componentRoots(faces, vertices)
  const locks = new Uint8Array(vertices)
  const noAttributes = new Float32Array()
  // If a local collapse creates defects, protect the surrounding triangles.
  // The final two attempts trade a higher triangle count for a usable result.
  for (const requested of [target, target, target, target * 2, target * 4]) {
    if (requested >= faces.length) return faces
    const [indices] = simplifier.simplifyWithAttributes(
      faces,
      source.positions,
      3,
      noAttributes,
      0,
      [],
      locks,
      requested,
      0.01,
      ["LockBorder"]
    )
    const candidate = restoreMissingComponents(
      components,
      faces,
      cleanTriangles(indices, coordinates)
    )
    const changes = changedVertices(
      original,
      irregularEdges(candidate, vertices),
      vertices
    )
    if (changes.size === 0) return candidate
    for (let i = 0; i < faces.length; i += 3) {
      const a = faces[i]!
      const b = faces[i + 1]!
      const c = faces[i + 2]!
      if (changes.has(a) || changes.has(b) || changes.has(c)) {
        locks[a] = locks[b] = locks[c] = 1
      }
    }
  }
  return faces
}

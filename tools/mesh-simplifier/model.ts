export type MeshFormat = "stl" | "obj"
export type MeshSource = {
  format: MeshFormat
  size: [number, number, number]
  positions: Float32Array<ArrayBuffer>
  indices: Uint32Array<ArrayBuffer>
}
export type Simplified =
  | { indices: Uint32Array<ArrayBuffer>; blob: Blob }
  | { indices: null }

export function triangleTarget(triangles: number, keep: number) {
  return Math.max(1, Math.ceil((triangles * keep) / 100))
}

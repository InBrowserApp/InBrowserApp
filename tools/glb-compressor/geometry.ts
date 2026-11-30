import type { GlbDocument } from "./types"

type Layout = {
  mode: "ATTRIBUTES" | "INDICES"
  byteStride: number
  count: number
}

const componentBytes: Record<number, number> = {
  5120: 1,
  5121: 1,
  5122: 2,
  5123: 2,
  5125: 4,
  5126: 4,
}
const componentCount: Record<string, number> = {
  SCALAR: 1,
  VEC2: 2,
  VEC3: 3,
  VEC4: 4,
  MAT2: 4,
  MAT3: 9,
  MAT4: 16,
}

export function geometryLayouts(document: GlbDocument) {
  const vertices = new Set<number>()
  const indices = new Set<number>()
  for (const mesh of document.meshes ?? []) {
    for (const primitive of mesh.primitives ?? []) {
      for (const group of [
        primitive.attributes,
        ...(primitive.targets ?? []),
      ]) {
        for (const index of Object.values(group)) vertices.add(index)
      }
      if (primitive.indices !== undefined) indices.add(primitive.indices)
    }
  }
  const usage = new Map<
    number,
    Array<{
      index: number
      accessor: NonNullable<GlbDocument["accessors"]>[number]
    }>
  >()
  document.accessors?.forEach((accessor, index) => {
    if (accessor.bufferView === undefined) return
    const uses = usage.get(accessor.bufferView) ?? []
    uses.push({ index, accessor })
    usage.set(accessor.bufferView, uses)
  })

  const layouts = new Map<number, Layout>()
  for (const [index, users] of usage) {
    const view = document.bufferViews?.[index]
    if (!view || !users.every(({ accessor }) => !accessor.sparse)) continue
    const usedByVertices = users.some(({ index }) => vertices.has(index))
    const [{ accessor, index: first }] = users as [
      (typeof users)[number],
      ...typeof users,
    ]
    const mode =
      users.length === 1 && indices.has(first) && !usedByVertices
        ? "INDICES"
        : "ATTRIBUTES"
    if (mode === "ATTRIBUTES" && !usedByVertices) continue
    if (
      !view.byteStride &&
      (users.length !== 1 || (accessor.byteOffset ?? 0) !== 0)
    )
      continue
    const bytes = componentBytes[accessor.componentType]
    const components = componentCount[accessor.type]
    const stride =
      view.byteStride ?? (bytes && components ? bytes * components : 0)
    if (
      !Number.isSafeInteger(stride) ||
      stride <= 0 ||
      view.byteLength % stride
    )
      continue
    const count = view.byteLength / stride
    if (count <= 0 || (!view.byteStride && count !== accessor.count)) continue
    if (mode === "INDICES") {
      if (
        accessor.type !== "SCALAR" ||
        ![5123, 5125].includes(accessor.componentType) ||
        view.byteStride
      )
        continue
    } else if (stride < 4 || stride > 256 || stride % 4) continue
    layouts.set(index, { mode, byteStride: stride, count })
  }
  return layouts
}

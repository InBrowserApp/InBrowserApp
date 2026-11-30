import { loadModel } from "@workspace/ui/model-viewer-loader"

import type { InstancedMesh, Mesh, Object3D } from "three"
import type { ModelFormat, OpenModel } from "@workspace/ui/model-viewer-loader"

export type ComparisonModel = OpenModel & { bytes: number; triangles: number }

const formats: Readonly<Record<string, ModelFormat>> = {
  stl: "stl",
  obj: "obj",
  glb: "gltf",
  "3mf": "3mf",
}

  .map((type) => `.${type}`)
  .join(",")

function countTriangles(object: Object3D) {
  let count = 0
  object.traverseVisible((node) => {
    const mesh = node as Mesh
    if (!mesh.isMesh) return
    const position = mesh.geometry.getAttribute("position")
    const { start, count: length } = mesh.geometry.drawRange
    const available = mesh.geometry.index?.count ?? position?.count ?? 0
    const triangles = Math.floor(
      Math.min(Math.max(0, available - start), length) / 3
    )
    const instances = node as InstancedMesh
    count += triangles * (instances.isInstancedMesh ? instances.count : 1)
  })
  return count
}

export async function loadComparison(
  file: File,
  signal: AbortSignal
): Promise<ComparisonModel> {
  const extension = file.name.split(".").at(-1)?.toLowerCase()
  const format =
    extension && Object.hasOwn(formats, extension)
      ? formats[extension]
      : undefined
  if (!format) throw new Error("Unsupported model")
  const model = await loadModel([file], format, signal, { preciseBounds: true })
  if (signal.aborted || (format === "gltf" && model.missingResources)) {
    model.dispose()
    signal.throwIfAborted()
    throw new Error("Missing GLB resources")
  }
  return { ...model, bytes: file.size, triangles: countTriangles(model.object) }
}

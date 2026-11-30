import { loadModel } from "@workspace/ui/model-viewer-loader"

import { measureModel } from "./measure-model"
import type { ModelFormat, OpenModel } from "@workspace/ui/model-viewer-loader"

export type ComparisonModel = OpenModel & { bytes: number; triangles: number }

const formats: Readonly<Record<string, ModelFormat>> = {
  stl: "stl",
  obj: "obj",
  glb: "gltf",
  "3mf": "3mf",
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
  const model = await loadModel([file], format, signal)
  try {
    signal.throwIfAborted()
    if (format === "gltf" && model.missingResources)
      throw new Error("Missing GLB resources")
    const metrics = measureModel(model.object)
    if (
      !(metrics.size.lengthSq() > 0) ||
      !Number.isFinite(metrics.size.lengthSq()) ||
      !Number.isFinite(metrics.center.lengthSq())
    ) {
      throw new Error("Invalid drawn model bounds")
    }
    return { ...model, ...metrics, bytes: file.size }
  } catch (error) {
    model.dispose()
    throw error
  }
}

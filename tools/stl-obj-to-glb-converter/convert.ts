import { loadModel } from "@workspace/ui/model-viewer-loader"
import { exportGlb } from "./core/export-glb"

export async function convert(
  model: File,
  assets: File[],
  metersPerUnit: number,
  up: "y" | "z",
  signal: AbortSignal
) {
  const format = /\.stl$/i.test(model.name) ? "stl" : "obj"
  const loaded = await loadModel([model, ...assets], format, signal)
  try {
    signal.throwIfAborted()
    const glb = await exportGlb(loaded.object, metersPerUnit, up)
    return {
      glb,
      name: model.name.replace(/\.(stl|obj)$/i, "") + ".glb",
      missing: Boolean(loaded.missingResources),
      missingPaths: loaded.missingPaths ?? [],
    }
  } finally {
    loaded.dispose()
  }
}

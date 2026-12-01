import { BufferAttribute, BufferGeometry } from "three"
import { createPointCloud, defaultPointSize } from "./point-cloud"
import { readPointFile } from "./read-point-file"
import type { LasData } from "./las-data"

export type LasSummary = {
  points: number
  shown: number
  pointSize: number
}

export async function loadLas(file: File, signal: AbortSignal) {
  signal.throwIfAborted()
  const worker = new Worker(new URL("./las.worker.ts", import.meta.url), {
    type: "module",
  })
  const { positions, colors, points } = await readPointFile<LasData>(
    worker,
    file,
    signal
  )
  signal.throwIfAborted()
  const geometry = new BufferGeometry()
  geometry.setAttribute("position", new BufferAttribute(positions, 3))
  if (colors) geometry.setAttribute("color", new BufferAttribute(colors, 3))
  return {
    object: createPointCloud(geometry),
    las: { points, shown: positions.length / 3, pointSize: defaultPointSize },
  }
}

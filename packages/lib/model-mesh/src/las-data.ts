import { LASLoaderWithParser } from "@loaders.gl/pointclouds/las/parser"

export type LasData = {
  positions: Float32Array<ArrayBuffer>
  colors?: Float32Array<ArrayBuffer>
  points: number
}

const previewPoints = 300_000
const chunkBytes = 1024 * 1024
// Three.js expects linear vertex colors and renders them back to sRGB.
const linearColor = Float32Array.from({ length: 256 }, (_, value) => {
  const srgb = value / 255
  return srgb <= 0.04045 ? srgb / 12.92 : ((srgb + 0.055) / 1.055) ** 2.4
})

async function* fileChunks(file: Blob) {
  for (let offset = 0; offset < file.size; offset += chunkBytes) {
    yield await file.slice(offset, offset + chunkBytes).arrayBuffer()
  }
}

export async function decodeLas(file: Blob): Promise<LasData> {
  const batches = LASLoaderWithParser.parseInBatches(fileChunks(file), {
    las: { fp64: true, colorDepth: 16, columns: ["POSITION", "COLOR_0"] },
  })
  let points = 0
  let sampleSize = 0
  let sampleStep = 1
  let positions: Float32Array<ArrayBuffer> | undefined
  let colors: Float32Array<ArrayBuffer> | undefined
  let hasColor = false
  let consumed = 0
  let drawn = 0
  let origin: readonly number[] = []
  for await (const batch of batches) {
    if ("attributes" in batch) throw new Error("Unexpected LAS data shape")
    const xyz = batch.getChild("POSITION")
    const rgb = batch.getChild("COLOR_0")
    if (!positions) {
      points = Number(batch.schema.metadata.get("las_pointsCount"))
      if (!Number.isSafeInteger(points) || points < 1)
        throw new Error("No LAS points")
      sampleSize = Math.min(points, previewPoints)
      if (sampleSize > 1) sampleStep = (points - 1) / (sampleSize - 1)
      positions = new Float32Array(sampleSize * 3)
      if (rgb) colors = new Float32Array(positions.length)
    }
    const end = consumed + batch.numRows
    while (drawn < sampleSize) {
      const index = Math.round(drawn * sampleStep)
      if (index >= end) break
      const point = xyz?.get(index - consumed)
      if (!point) throw new Error("Missing LAS position")
      // Remove the projected origin in double precision before storing floats.
      if (!drawn) origin = Array.from(point)
      const color = rgb?.get(index - consumed)
      for (let axis = 0; axis < 3; axis++) {
        positions[drawn * 3 + axis] = point.get(axis) - origin[axis]!
        if (colors && color) {
          const value = linearColor[color.get(axis)]!
          colors[drawn * 3 + axis] = value
          hasColor ||= value > 0
        }
      }
      drawn++
    }
    consumed = end
  }
  if (!positions || consumed !== points || drawn !== sampleSize) {
    throw new Error("Incomplete LAS point cloud")
  }
  return { positions, colors: hasColor ? colors : undefined, points }
}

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

function hasRgbChannels(values: ArrayLike<number>) {
  for (let index = 0; index < values.length; index += 4) {
    if (values[index] || values[index + 1] || values[index + 2]) return true
  }
  return false
}

async function readLas(file: Blob, colorDepth: 8 | 16) {
  const batches = LASLoaderWithParser.parseInBatches(fileChunks(file), {
    las: { fp64: true, colorDepth, columns: ["POSITION", "COLOR_0"] },
  })
  let points = 0
  let sampleSize = 0
  let sampleStep = 1
  let positions: Float32Array<ArrayBuffer> | undefined
  let colors: Float32Array<ArrayBuffer> | undefined
  let wideColor = false
  let consumed = 0
  let drawn = 0
  let origin: readonly number[] = []
  for await (const batch of batches) {
    if ("attributes" in batch) throw new Error("Unexpected LAS data shape")
    const xyz = batch.getChild("POSITION")
    const rgb = batch.getChild("COLOR_0")
    if (colorDepth === 16 && rgb && !wideColor) {
      const channels = rgb.getChildAt(0)?.toArray()
      wideColor = !!channels && hasRgbChannels(channels)
    }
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
          colors[drawn * 3 + axis] = linearColor[color.get(axis)]!
        }
      }
      drawn++
    }
    consumed = end
  }
  if (!positions || consumed !== points || drawn !== sampleSize) {
    throw new Error("Incomplete LAS point cloud")
  }
  return {
    data: {
      positions,
      colors: colors?.some((value) => value > 0) ? colors : undefined,
      points,
    },
    tryLegacyColors: colorDepth === 16 && !!colors && !wideColor,
  }
}

export async function decodeLas(file: Blob): Promise<LasData> {
  // Decide depth for the entire file. Some producers put 8-bit RGB in LAS's
  // 16-bit fields. A zero high byte throughout is the signal to read those.
  const preview = await readLas(file, 16)
  return preview.tryLegacyColors ? (await readLas(file, 8)).data : preview.data
}

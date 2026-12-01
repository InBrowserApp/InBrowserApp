import {
  readDirectory,
  readHeader,
  writeLas,
  type LasHeader,
  type PointSummary,
} from "./header"

export type Sampling =
  | { mode: "stride"; step: number }
  | { mode: "voxel"; size: number }

const chunkBytes = 1024 * 1024

async function* fileChunks(file: Blob) {
  for (let offset = 0; offset < file.size; offset += chunkBytes) {
    yield await file.slice(offset, offset + chunkBytes).arrayBuffer()
  }
}

async function* rawBatches(file: Blob, header: LasHeader) {
  const recordsPerBatch = Math.floor(chunkBytes / header.recordSize)
  if (header.compressed) {
    const { decodeLAZFileInBatches } =
      await import("@loaders.gl/pointclouds/las/api")
    for await (const batch of decodeLAZFileInBatches(fileChunks(file), {
      core: { batchSize: recordsPerBatch },
    })) {
      yield batch.arrayBuffer
    }
    return
  }
  for (let start = 0; start < header.points; start += recordsPerBatch) {
    const offset = header.pointOffset + start * header.recordSize
    const end =
      header.pointOffset +
      Math.min(header.points, start + recordsPerBatch) * header.recordSize
    yield await file.slice(offset, end).arrayBuffer()
  }
}

function voxelIndex(raw: number, ratio: number) {
  const index = raw * ratio
  // A decimal boundary can land just below its integer after binary rounding.
  const boundary = Math.round(index)
  return Math.abs(index - boundary) <= 2 * Number.EPSILON * Math.abs(index)
    ? boundary
    : Math.floor(index)
}

function voxelSampler(size: number, scale: number[]) {
  const [xScale, yScale, zScale] = scale.map((axis) => Math.min(1, axis / size))
  const occupied = new Set<string>()
  return (x: number, y: number, z: number) => {
    const key = `${voxelIndex(x, xScale!)}:${voxelIndex(y, yScale!)}:${voxelIndex(z, zScale!)}`
    if (occupied.has(key)) return false
    occupied.add(key)
    return true
  }
}

export async function thinPointCloud(
  file: Blob,
  sampling: Sampling,
  report: (percent: number) => void = () => {}
) {
  const header = await readHeader(file)
  const directory = await readDirectory(file, header)
  const { points, recordSize, format } = header
  const step = sampling.mode === "stride" ? sampling.step : 1
  const filterVoxel =
    sampling.mode === "voxel"
      ? voxelSampler(sampling.size, header.scale)
      : undefined
  const summary: PointSummary = {
    count: 0,
    returns: Array<number>(15).fill(0),
    min: [Infinity, Infinity, Infinity],
    max: [-Infinity, -Infinity, -Infinity],
  }
  const parts: Blob[] = []
  const returnMask = format >= 6 ? 15 : 7
  let seen = 0
  let reported = 0
  for await (const batch of rawBatches(file, header)) {
    const bytes = new Uint8Array(batch)
    const view = new DataView(batch)
    const batchPoints = bytes.length / recordSize
    if (!Number.isInteger(batchPoints) || seen + batchPoints > points) {
      throw new Error("Unexpected LAS point data length")
    }
    const first = (step - (seen % step)) % step
    const output = new Uint8Array(Math.ceil(batchPoints / step) * recordSize)
    let written = 0
    for (let index = first; index < batchPoints; index += step) {
      const offset = index * recordSize
      const x = view.getInt32(offset, true)
      const y = view.getInt32(offset + 4, true)
      const z = view.getInt32(offset + 8, true)
      if (filterVoxel && !filterVoxel(x, y, z)) continue
      output.set(bytes.subarray(offset, offset + recordSize), written)
      written += recordSize
      summary.count++
      const returnIndex = (bytes[offset + 14]! & returnMask) - 1
      if (returnIndex >= 0)
        summary.returns[returnIndex] = summary.returns[returnIndex]! + 1
      summary.min[0] = Math.min(summary.min[0]!, x)
      summary.min[1] = Math.min(summary.min[1]!, y)
      summary.min[2] = Math.min(summary.min[2]!, z)
      summary.max[0] = Math.max(summary.max[0]!, x)
      summary.max[1] = Math.max(summary.max[1]!, y)
      summary.max[2] = Math.max(summary.max[2]!, z)
    }
    seen += batchPoints
    if (written) parts.push(new Blob([output.subarray(0, written)]))
    const percent = Math.floor((seen / points) * 100)
    if (percent > reported) {
      report(percent)
      reported = percent
    }
  }
  if (seen !== points || !summary.count)
    throw new Error("Incomplete LAS point data")
  const fileOutput = writeLas(directory, header, parts, summary)
  return { file: fileOutput, kept: summary.count }
}
